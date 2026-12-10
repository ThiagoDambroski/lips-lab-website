import type { TypesOptions } from "../Types";
import pinkGloss from "../../../assets/gloss pink.svg";
import finalBatom from "../../../assets/final batom.svg";

export type ProductKey = Exclude<TypesOptions, undefined>;

export type ProductConfig = {
  type: ProductKey;
  label: string;
  displayName: string;
  variantId: number;
  previewImage: string;
};

export const CREATE_BATOM_PRICE = 35;
export const DEFAULT_BOX_FONT = "century-gothic";

export const PRODUCT_CONFIG: Record<ProductKey, ProductConfig> = {
  gloss: {
    type: "gloss",
    label: "GLOSS",
    displayName: "GLOSS LABIAL",
    variantId: 47048949006593,
    previewImage: pinkGloss,
  },
  batom: {
    type: "batom",
    label: "BATOM",
    displayName: "BATOM",
    variantId: 47049932833025,
    previewImage: finalBatom,
  },
};

export const FALLBACK_PRODUCT_TYPE: ProductKey = "gloss";

export function getProductConfig(type: TypesOptions): ProductConfig {
  return PRODUCT_CONFIG[type ?? FALLBACK_PRODUCT_TYPE];
}
