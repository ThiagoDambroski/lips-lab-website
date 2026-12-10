import type { AdditivesOptions, BaseOptions, EyeColorOptions, HairColorOptions, SkinToneOptions, SmelltOptions } from '../Types';

import glitter01 from "../../../assets/supplier/glitter-01.png";
import glitter02 from "../../../assets/supplier/glitter-02.png";
import glitter03 from "../../../assets/supplier/glitter-03.png";
import glitter04 from "../../../assets/supplier/glitter-04.png";
import glitter05 from "../../../assets/supplier/glitter-05.png";
import glitter06 from "../../../assets/supplier/glitter-06.png";
import glitter07 from "../../../assets/supplier/glitter-07.png";
import glitter08 from "../../../assets/supplier/glitter-08.png";
import glitter09 from "../../../assets/supplier/glitter-09.png";
import glitter10 from "../../../assets/supplier/glitter-10.png";
import glitter11 from "../../../assets/supplier/glitter-11.png";
import glitter12 from "../../../assets/supplier/glitter-12.png";
import pearl01 from "../../../assets/supplier/perola-01.png";
import pearl02 from "../../../assets/supplier/perola-02.png";
import pearl03 from "../../../assets/supplier/perola-03.png";
import pearl04 from "../../../assets/supplier/perola-04.png";
import pearl05 from "../../../assets/supplier/perola-05.png";
import pearl06 from "../../../assets/supplier/perola-06.png";
import pearl07 from "../../../assets/supplier/perola-07.png";
import pearl08 from "../../../assets/supplier/perola-08.png";
import pearl09 from "../../../assets/supplier/perola-09.png";
import pearl10 from "../../../assets/supplier/perola-10.png";
import pearl11 from "../../../assets/supplier/perola-11.png";
import pearl12 from "../../../assets/supplier/perola-12.png";
import pearl13 from "../../../assets/supplier/perola-13.png";
import aroma01 from "../../../assets/supplier/aroma-01.png";
import aroma02 from "../../../assets/supplier/aroma-02.png";
import aroma03 from "../../../assets/supplier/aroma-03.png";
import aroma04 from "../../../assets/supplier/aroma-04.png";
import aroma05 from "../../../assets/supplier/aroma-05.png";
import aroma06 from "../../../assets/supplier/aroma-06.png";
import aroma07 from "../../../assets/supplier/aroma-07.png";
import aroma08 from "../../../assets/supplier/aroma-08.png";
import aroma09 from "../../../assets/supplier/aroma-09.png";
import aroma10 from "../../../assets/supplier/aroma-10.png";
import aroma11 from "../../../assets/supplier/aroma-11.png";
import aroma12 from "../../../assets/supplier/aroma-12.png";
import aroma13 from "../../../assets/supplier/aroma-13.png";
import aroma14 from "../../../assets/supplier/aroma-14.png";
import aroma15 from "../../../assets/supplier/aroma-15.png";
import aroma16 from "../../../assets/supplier/aroma-16.png";
import aroma17 from "../../../assets/supplier/aroma-17.png";
import aroma18 from "../../../assets/supplier/aroma-18.png";
import aroma19 from "../../../assets/supplier/aroma-19.png";
import aroma20 from "../../../assets/supplier/aroma-20.png";
import additive01 from "../../../assets/supplier/additive-01.png";
import additive02 from "../../../assets/supplier/additive-02.png";
import additive03 from "../../../assets/supplier/additive-03.png";

import muitoClara from "../../../assets/pele muito clara.svg"
import clara from "../../../assets/pele clara.svg"
import morenaClara from "../../../assets/morena clara.svg"
import morena from "../../../assets/morena.svg"
import morenaEscura from "../../../assets/morena escura.svg"
import escura from "../../../assets/escura.svg"

import olhoAzul from "../../../assets/olhos azul.svg"
import olhoVerde from "../../../assets/olhos verdes.svg"
import olhoCinza from "../../../assets/olhos cinza.svg"
import olhoCastanho from "../../../assets/olhos castanhos.svg"
import olhoEscuro from "../../../assets/olhos escuros.svg"

import cabeloPreto from "../../../assets/cabelo preto.svg"
import cabeloCastanhoEsc from "../../../assets/cabelo castanho escuro.svg"
import cabeloCastanhoCla from "../../../assets/cabelo castanho claro.svg"
import cabeloCinza from "../../../assets/cabelo cinza.svg"
import cabeloLoiro from "../../../assets/cabelo loiro.svg"
import cabeloRuvido from "../../../assets/cabelo ruivo.svg"

export type ColorOption = {
  hex: string;
  sub: string;
};

export interface GlitterColor {
  id: number;
  name: string;
  img: string;
  category: string;
}

export const allColors: ColorOption[] = [
  { hex: '#D13C72', sub: 'MAGENTA' },
  { hex: '#9B243C', sub: 'RUBY RED' },
  { hex: '#6D1718', sub: 'WINEBERRY' },
  { hex: '#E85D70', sub: 'CORAL' },
  { hex: '#A42324', sub: 'CRIMSON' },
  { hex: '#C23210', sub: 'FLAME' },

  { hex: '#DF4728', sub: 'PAPRIKA' },
  { hex: '#E8CA6C', sub: 'PEACH' },
  { hex: '#AA1B11', sub: 'RED' },
  { hex: '#6F2C16', sub: 'RUSSET' },
  { hex: '#4B301B', sub: 'BROWN' },
  { hex: '#53150B', sub: 'MAHOGANY' },

  { hex: '#4E3320', sub: 'COCOA' },
  { hex: '#130201', sub: 'BLACK' },
  { hex: '#0D2B4A', sub: 'BLUEBERRY' },
  { hex: '#C96D10', sub: 'MARIGOLD' },
  { hex: '#B48A22', sub: 'OCHRE' },
  { hex: '#0A0A4D', sub: 'SAPPHIRE' },
  { hex: '#FCFBF9', sub: 'WHITE' },
];



export const glitterOptions: GlitterColor[] = [
  { id: 101, name: "Glitter 01", img: glitter01, category: "Glitter" },
  { id: 102, name: "Glitter 02", img: glitter02, category: "Glitter" },
  { id: 103, name: "Glitter 03", img: glitter03, category: "Glitter" },
  { id: 104, name: "Glitter 04", img: glitter04, category: "Glitter" },
  { id: 105, name: "Glitter 05", img: glitter05, category: "Glitter" },
  { id: 106, name: "Glitter 06", img: glitter06, category: "Glitter" },
  { id: 107, name: "Glitter 07", img: glitter07, category: "Glitter" },
  { id: 108, name: "Glitter 08", img: glitter08, category: "Glitter" },
  { id: 109, name: "Glitter 09", img: glitter09, category: "Glitter" },
  { id: 110, name: "Glitter 10", img: glitter10, category: "Glitter" },
  { id: 111, name: "Glitter 11", img: glitter11, category: "Glitter" },
  { id: 112, name: "Glitter 12", img: glitter12, category: "Glitter" },
  { id: 201, name: "Pérola 01", img: pearl01, category: "Pérola" },
  { id: 202, name: "Pérola 02", img: pearl02, category: "Pérola" },
  { id: 203, name: "Pérola 03", img: pearl03, category: "Pérola" },
  { id: 204, name: "Pérola 04", img: pearl04, category: "Pérola" },
  { id: 205, name: "Pérola 05", img: pearl05, category: "Pérola" },
  { id: 206, name: "Pérola 06", img: pearl06, category: "Pérola" },
  { id: 207, name: "Pérola 07", img: pearl07, category: "Pérola" },
  { id: 208, name: "Pérola 08", img: pearl08, category: "Pérola" },
  { id: 209, name: "Pérola 09", img: pearl09, category: "Pérola" },
  { id: 210, name: "Pérola 10", img: pearl10, category: "Pérola" },
  { id: 211, name: "Pérola 11", img: pearl11, category: "Pérola" },
  { id: 212, name: "Pérola 12", img: pearl12, category: "Pérola" },
  { id: 213, name: "Pérola 13", img: pearl13, category: "Pérola" },
];

export const baseGloss: { id: BaseOptions, name: string, description: string }[] = [
  { id: "BRILHO INTENSO", name: "BRILHO INTENSO", description: "Hidrata e proporciona brilho aos lábios, com uma textura leve, fluida e não pegajosa" },
  { id: "BASE MÁGICA", name: "BASE MÁGICA", description: "Base suave, hidratante e brilhante que, ao ser aplicada nos lábios, muda de cor para cor-de-rosa" },
];

export const smellOptions: { id: SmelltOptions, name: string, img: string }[] = [
  { id: "Chocolate", name: "Chocolate", img: aroma01 },
  { id: "Maçã Verde", name: "Maçã Verde", img: aroma02 },
  { id: "Pêssego", name: "Pêssego", img: aroma03 },
  { id: "Rosa", name: "Rosa", img: aroma04 },
  { id: "Jasmim", name: "Jasmim", img: aroma05 },
  { id: "Morango", name: "Morango", img: aroma06 },
  { id: "Baunilha", name: "Baunilha", img: aroma07 },
  { id: "Mirtilo", name: "Mirtilo", img: aroma08 },
  { id: "Laranja Doce", name: "Laranja Doce", img: aroma09 },
  { id: "Limão Branco", name: "Limão Branco", img: aroma10 },
  { id: "Cereja", name: "Cereja", img: aroma11 },
  { id: "Uva", name: "Uva", img: aroma12 },
  { id: "Melancia", name: "Melancia", img: aroma13 },
  { id: "Tutti Frutti", name: "Tutti Frutti", img: aroma14 },
  { id: "Menta", name: "Menta", img: aroma15 },
  { id: "Pastilha Elástica", name: "Pastilha Elástica", img: aroma16 },
  { id: "Café", name: "Café", img: aroma17 },
  { id: "Flor de Imperador", name: "Flor de Imperador", img: aroma18 },
  { id: "Melão", name: "Melão", img: aroma19 },
  { id: "Ananás", name: "Ananás", img: aroma20 },
];

export const additiveOptions: { id: AdditivesOptions, name: string, description: string, img: string }[] = [
  { id: "ÓLEO DE AMÊNDOAS DOCES", name: "ÓLEO DE AMÊNDOAS DOCES", description: "Nutre, hidrata e suaviza os lábios.", img: additive01 },
  { id: "ÓLEO DE JOJOBA", name: "ÓLEO DE JOJOBA", description: "Ajuda a proteger, reter a hidratação e manter os lábios macios.", img: additive02 },
  { id: "VITAMINA E", name: "VITAMINA E", description: "Com ação antioxidante, ajuda a proteger e a suavizar os lábios.", img: additive03 },
];

export const eyesOptions: { id: EyeColorOptions; img: string }[] = [
  { id: "azul", img: olhoAzul },
  { id: "verde", img: olhoVerde },
  { id: "verde-cinza", img: olhoCinza },
  { id: "castanho", img: olhoCastanho },
  { id: "preto-castanho-escuro", img: olhoEscuro },
];

export const skinOptions: { id: SkinToneOptions; img: string }[] = [
  { id: "muito-claro", img: muitoClara },
  { id: "rosado", img: clara },
  { id: "oliva", img: morenaClara },
  { id: "ambar", img: morena },
  { id: "escuro", img: morenaEscura },
  { id: "muito-escuro", img: escura },
];

export const hairOptions: { id: HairColorOptions; img: string }[] = [
  { id: "preto", img: cabeloPreto },
  { id: "castanho-escuro", img: cabeloCastanhoEsc },
  { id: "castanho-claro", img: cabeloCastanhoCla },
  { id: "cinzento", img: cabeloCinza },
  { id: "loiro", img: cabeloLoiro },
  { id: "ruivo", img: cabeloRuvido },
];

