import { smellOptions, additiveOptions } from "../data/builderOptions";

export type InfoContent = {
  title: string;
  paragraphs: string[];
  noteTitle?: string;
  noteLines?: string[];
};

export type InfoKind = "additive" | "smell";

export function createInfoKey(kind: InfoKind, id: string): string {
  return `${kind}:${id}`;
}

export const TASTE_INFO: Record<string, InfoContent> = Object.fromEntries([
  ...smellOptions.map((option) => [createInfoKey("smell", option.id), { title: option.name.toUpperCase(), paragraphs: [`Aroma de ${option.name.toLowerCase()} para personalizar o cheiro e o sabor do teu produto.`] }]),
  ...additiveOptions.map((option) => [createInfoKey("additive", option.id), { title: option.name, paragraphs: [option.description] }]),
]);
