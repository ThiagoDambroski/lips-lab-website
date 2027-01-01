import { SHOPIFY_SHOP_URL } from "../../config/site";
import {
  DIGITAL_VARIANT_BY_GIFT_OPTION,
  VARIANT_BY_GIFT_OPTION,
} from "../../GiftCard/constants/giftCardOptions";
import type { CartItem } from "./cartTypes";

const STOREFRONT_API_VERSION = "2026-07";

const PRODUCT_VARIANTS_QUERY = `
  query ProductVariants($id: ID!) {
    product(id: $id) {
      variants(first: 20) {
        nodes {
          id
          availableForSale
        }
      }
    }
  }
`;

const CART_CREATE_MUTATION = `
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

type ProductVariantsResponse = {
  data?: {
    product?: {
      variants?: {
        nodes?: Array<{
          id: string;
          availableForSale?: boolean;
        }>;
      };
    } | null;
  };
  errors?: Array<{
    message: string;
  }>;
};

type CartCreateResponse = {
  data?: {
    cartCreate?: {
      cart?: {
        checkoutUrl?: string;
      } | null;
      userErrors?: Array<{
        field?: string[] | null;
        message: string;
      }>;
    };
  };
  errors?: Array<{
    message: string;
  }>;
};

type ShopifyReadyCartItem = CartItem & {
  shopifyVariantId: string;
};

function getNumericShopifyId(gid: string) {
  return gid.split("/").at(-1) ?? "";
}

async function fetchStorefrontGraphQl<T>(query: string, variables: Record<string, unknown>) {
  const response = await fetch(`${SHOPIFY_SHOP_URL}/api/${STOREFRONT_API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error("Não foi possível comunicar com o Shopify.");
  }

  return response.json() as Promise<T>;
}

const VARIANT_FIELDS = "id availableForSale requiresShipping price { amount currencyCode }";

type StoreVariant = {
  id: string;
  availableForSale: boolean;
  requiresShipping: boolean;
  price: { amount: string; currencyCode: string };
};

async function resolveSelection(item: CartItem) {
  const selection = item.selection;
  if (!selection) throw new Error("Falta a seleção do artigo.");
  const gift = selection.kind === "voucher" ? selection : null;
  const digital = gift?.digital ?? false;
  const invalid = new Error(
    "Não foi possível confirmar o preço ou a entrega de " +
      item.name +
      ". Contacta a Lips Lab antes de concluir a compra.",
  );
  if (!Number.isInteger(item.quantity) || item.quantity < 1 || digital !== hasEmailVoucher([item]))
    throw invalid;
  if (
    gift &&
    ((gift.boxed && digital) ||
      !Number.isInteger(gift.amount) ||
      gift.amount < 20 ||
      gift.amount > 300 ||
      Math.round(item.unitPrice * 100) !== gift.amount * 100 + (gift.boxed ? 799 : 0))
  )
    throw invalid;
  const options =
    selection.kind === "reorder"
      ? [{ name: "Produto", value: selection.product }]
      : [
          { name: "Valor", value: String(selection.amount) },
          ...(digital ? [] : [{ name: "Caixa", value: selection.boxed ? "Sim" : "Não" }]),
        ];
  const variantQuery = `variantBySelectedOptions(selectedOptions:$options) { ${VARIANT_FIELDS} }`;
  const anchor = digital ? DIGITAL_VARIANT_BY_GIFT_OPTION.single : VARIANT_BY_GIFT_OPTION.single;
  const productQuery = gift
    ? `node(id:"gid://shopify/ProductVariant/${anchor}") { ... on ProductVariant { product { ${variantQuery} } } }`
    : `product(handle:"recriar") { ${variantQuery} }`;
  type Product = { variantBySelectedOptions?: StoreVariant | null };
  const result = await fetchStorefrontGraphQl<{
    data?: { node?: { product?: Product }; product?: Product };
    errors?: unknown[];
  }>(`query SelectedVariant($options:[SelectedOptionInput!]!) { ${productQuery} }`, { options });
  if (result.errors?.length) throw invalid;
  let variant = (gift ? result.data?.node?.product : result.data?.product)?.variantBySelectedOptions;
  if (!variant && gift && (gift.amount === 55 || gift.amount === 99)) {
    const option = gift.amount === 55 ? "single" : "pack";
    const id = digital
      ? DIGITAL_VARIANT_BY_GIFT_OPTION[option]
      : VARIANT_BY_GIFT_OPTION[
          gift.boxed ? (option === "single" ? "experienceGiftBox" : "packGiftBox") : option
        ];
    const legacy = await fetchStorefrontGraphQl<{ data?: { node?: StoreVariant } }>(
      `query OriginalVoucher($id:ID!) { node(id:$id) { ... on ProductVariant { ${VARIANT_FIELDS} } } }`,
      { id: "gid://shopify/ProductVariant/" + id },
    );
    variant = legacy.data?.node;
  }
  if (
    !variant?.availableForSale ||
    variant.requiresShipping !== !digital ||
    variant.price.currencyCode !== "EUR" ||
    Math.round(Number(variant.price.amount) * 100) !== Math.round(item.unitPrice * 100)
  )
    throw invalid;
  return getNumericShopifyId(variant.id);
}

async function resolveShopifyVariantId(item: CartItem) {
  if (item.selection) return resolveSelection(item);
  if (item.shopifyVariantId) return item.shopifyVariantId;

  if (!item.shopifyProductId) {
    throw new Error(`O produto “${item.name}” ainda não está ligado ao Shopify.`);
  }

  const payload = await fetchStorefrontGraphQl<ProductVariantsResponse>(PRODUCT_VARIANTS_QUERY, {
    id: `gid://shopify/Product/${item.shopifyProductId}`,
  });

  const graphQlError = payload.errors?.[0]?.message;

  if (graphQlError) {
    throw new Error(graphQlError);
  }

  const excludedVariantIds = new Set(item.shopifyExcludedVariantIds ?? []);
  const variants = payload.data?.product?.variants?.nodes ?? [];
  const variant = variants.find((candidate) => {
    const variantId = getNumericShopifyId(candidate.id);
    return candidate.availableForSale !== false && !excludedVariantIds.has(variantId);
  });

  if (!variant) {
    throw new Error(`Não foi encontrada uma variante disponível para “${item.name}”.`);
  }

  return getNumericShopifyId(variant.id);
}

export function hasEmailVoucher(items: CartItem[]): boolean {
  return items.some(
    (item) =>
      item.source === "gift-card" &&
      item.details.some(
        (detail) => detail.label === "Entrega pretendida" && detail.value.startsWith("Envio por e-mail"),
      ),
  );
}

function assertValidEmailVoucherVariants(items: CartItem[]) {
  const configuredVariantIds = new Set(
    Object.values(DIGITAL_VARIANT_BY_GIFT_OPTION).filter((value): value is string => Boolean(value)),
  );

  for (const item of items) {
    if (item.selection || !hasEmailVoucher([item])) continue;
    if (!item.shopifyVariantId || !configuredVariantIds.has(item.shopifyVariantId)) {
      throw new Error(
        "O voucher por e-mail ainda não está configurado no Shopify. Remove-o do carrinho e seleciona entrega física ou levantamento.",
      );
    }
  }
}

async function resolveShopifyItems(items: CartItem[]): Promise<ShopifyReadyCartItem[]> {
  assertValidEmailVoucherVariants(items);
  return Promise.all(
    items.map(async (item) => ({
      ...item,
      shopifyVariantId: await resolveShopifyVariantId(item),
    })),
  );
}

function buildLineAttributes(item: CartItem) {
  return [
    { key: "Descrição", value: item.description },
    ...item.details.map((detail) => ({ key: detail.label, value: detail.value })),
    { key: "Lips Lab item", value: item.id },
  ];
}

export async function createShopifyCheckoutUrl(items: CartItem[]) {
  const resolvedItems = await resolveShopifyItems(items);
  const payload = await fetchStorefrontGraphQl<CartCreateResponse>(CART_CREATE_MUTATION, {
    input: {
      lines: resolvedItems.map((item) => ({
        merchandiseId: `gid://shopify/ProductVariant/${item.shopifyVariantId}`,
        quantity: item.quantity,
        attributes: buildLineAttributes(item),
      })),
    },
  });

  const graphQlError = payload.errors?.[0]?.message;
  const userError = payload.data?.cartCreate?.userErrors?.[0]?.message;
  const checkoutUrl = payload.data?.cartCreate?.cart?.checkoutUrl;

  if (graphQlError) {
    throw new Error(graphQlError);
  }

  if (userError) {
    throw new Error(userError);
  }

  if (!checkoutUrl) {
    throw new Error("O Shopify não devolveu um checkout válido.");
  }

  return checkoutUrl;
}

export async function buildShopifyCartFallbackUrl(items: CartItem[]) {
  const resolvedItems = await resolveShopifyItems(items);
  const variants = resolvedItems.map((item) => `${item.shopifyVariantId}:${item.quantity}`).join(",");
  const params = new URLSearchParams();

  params.set("storefront", "true");

  resolvedItems.forEach((item, index) => {
    params.set(`attributes[Produto ${index + 1}]`, `${item.name} — ${item.description}`);
  });

  return `${SHOPIFY_SHOP_URL}/cart/${variants}?${params.toString()}`;
}
