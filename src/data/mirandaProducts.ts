import batomImage from "../assets/tironds-campaign/tironds-6323.webp";
import glossImage from "../assets/tironds-campaign/tironds-6260.webp";
import packImage from "../assets/tironds-campaign/tironds-6382.webp";
import queixaCrimeImage from "../assets/miranda-queixa-crime/queixa-crime-catarina.webp";
import mirandaPackImage from "../assets/miranda-pack/pack-catarina.webp";

export const QUEIXA_CRIME_PRICE = 25.99;
export const MIRANDA_PACK_PRICE = 54.99;

export type MirandaProductId = "gloss" | "batom" | "pack" | "queixa-crime" | "miranda-pack";

export type MirandaProduct = {
  id: MirandaProductId;
  title: string;
  collectionName: string;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
};

export const mirandaProducts: MirandaProduct[] = [
  {
    id: "queixa-crime",
    title: "Batom + Bolsa",
    collectionName: "“Queixa Crime”",
    price: QUEIXA_CRIME_PRICE,
    image: queixaCrimeImage,
    imageAlt: "Catarina Miranda com o batom vermelho Queixa Crime da Lips Lab x Tiironds",
    description: "Batom vermelho mate Queixa Crime, com bolsa incluída, da edição Lips Lab x Tiironds.",
  },
  {
    id: "miranda-pack",
    title: "2 Batons + Lip Gloss",
    collectionName: "Pack | Catarina Miranda",
    price: MIRANDA_PACK_PRICE,
    image: mirandaPackImage,
    imageAlt: "Catarina Miranda apresenta o pack com dois batons e um lip gloss da edição Lips Lab x Tiironds",
    description: "Pack com os batons Queixa Crime e Nude Perseguição e o lip gloss Beijinhos à Prima.",
  },
  {
    id: "batom",
    title: "Batom",
    collectionName: "“Nude Perseguição”",
    price: 22,
    image: batomImage,
    imageAlt: "Batom Nude Perseguição da edição Lips Lab x Tiironds",
    description: "Batom Nude Perseguição da edição especial Lips Lab x Tiironds.",
  },
  {
    id: "gloss",
    title: "Lip Gloss",
    collectionName: "“Beijinhos à Prima”",
    price: 19,
    image: glossImage,
    imageAlt: "Lip Gloss Beijinhos à Prima da edição Lips Lab x Tiironds",
    description: "Lip Gloss Beijinhos à Prima da edição especial Lips Lab x Tiironds.",
  },
  {
    id: "pack",
    title: "Batom & Lip Gloss",
    collectionName: "Combo",
    price: 35,
    image: packImage,
    imageAlt: "Combo Batom e Lip Gloss da edição Lips Lab x Tiironds",
    description: "Combo com Batom e Lip Gloss da edição especial Lips Lab x Tiironds.",
  },
];

export function getMirandaProduct(productId: string | undefined) {
  return mirandaProducts.find((product) => product.id === productId);
}
