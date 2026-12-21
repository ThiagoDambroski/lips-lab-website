export type ProductType = null | {
  id: number;
  type: TypesOptions;
  color: string | undefined;
  glitter: string;
  base: BaseOptions;
  smell: SmelltOptions;
  aditive: AdditivesOptions[];
  boxText: string;
  boxFont: string;
  boxImage: string;
  price: number;
  selected_colors_sub?: string;
  final_color_hex?: string;
  charms?: string;
  batomFormat?: string;
};

export type productType = ProductType;

export type Palette = {
  id: string;
  colors: string[];
  primary: string;
};

export type PaletteCombo = {
  id: string;
  top: Palette;
  bottom: Palette;
  rows: [string[], string[]];
  colors: string[];
  primary: string;
};

export type TypesOptions = undefined | "gloss" | "batom";

export type BaseOptions = "none" | "BRILHO INTENSO" | "BASE MÁGICA";

export type EsenceOptions =
  | "none"
  | "Especiarias Exóticas"
  | "Baunilha"
  | "Cappuccino"
  | "LARANJA E FLOR DE MIMOSA"
  | "Chocolate";

export type SmelltOptions =
  | "none"
  | "Chocolate"
  | "Maçã Verde"
  | "Pêssego"
  | "Rosa"
  | "Jasmim"
  | "Morango"
  | "Baunilha"
  | "Mirtilo"
  | "Laranja Doce"
  | "Limão Branco"
  | "Cereja"
  | "Uva"
  | "Melancia"
  | "Tutti Frutti"
  | "Menta"
  | "Pastilha Elástica"
  | "Café"
  | "Flor de Imperador"
  | "Melão"
  | "Ananás";

export type AdditivesOptions = "none" | "ÓLEO DE AMÊNDOAS DOCES" | "ÓLEO DE JOJOBA" | "VITAMINA E";

export type EyeColorOptions =
  | undefined
  | "azul"
  | "verde"
  | "verde-cinza"
  | "castanho"
  | "preto-castanho-escuro";

export type SkinToneOptions =
  | undefined
  | "muito-claro"
  | "rosado"
  | "oliva"
  | "ambar"
  | "escuro"
  | "muito-escuro";

export type HairColorOptions =
  | undefined
  | "preto"
  | "castanho-escuro"
  | "castanho-claro"
  | "cinzento"
  | "loiro"
  | "ruivo";
