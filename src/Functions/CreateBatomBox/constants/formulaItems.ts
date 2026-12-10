import type { ProductKey } from "./productConfig";
import { baseGloss } from "../data/builderOptions";

export type FormulaItem = { id: string; question: string; answers: string; type: ProductKey };

const compositionNotice = "Para conhecer a lista completa de ingredientes (INCI) da nova fórmula, contacta a Lips Lab antes de concluir a compra.";

export const FORMULA_ITEMS: FormulaItem[] = [
  ...baseGloss.map((base): FormulaItem => ({ id: base.id, question: base.name, answers: `${base.description}. ${compositionNotice}`, type: "gloss" })),
  { id: "batom", question: "BATOM", answers: compositionNotice, type: "batom" },
];
