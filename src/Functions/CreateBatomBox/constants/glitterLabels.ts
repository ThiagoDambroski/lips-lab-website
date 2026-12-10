import { glitterOptions } from "../data/builderOptions";

export const GLITTER_LABELS: Record<number, string> = Object.fromEntries(glitterOptions.map(({ id, name }) => [id, name]));
