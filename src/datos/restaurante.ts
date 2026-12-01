/*
  DATOS DEL RESTAURANTE — Sobremesa es un restaurante CONCEPTUAL.
  Todo lo marcado como EJEMPLO (dirección, teléfono, correo, horarios,
  precios y redes) es ficticio. Reemplázalo aquí y se actualiza en toda la web.
*/

import type { ClaveImagen } from "./imagenes";

export const marca = {
  nombre: "Sobremesa",
  lema: "Cocina colombiana sin afán",
  descripcion:
    "Restaurante de cocina colombiana en Bogotá: sopas de olla, platos de casa y onces con chocolate. Ven a comer y quédate a la sobremesa.",
};

// EJEMPLO — reemplazar por los datos reales
export const contacto = {
  direccion: "Calle 45 # 22-18",
  barrio: "Teusaquillo, Bogotá",
  telefono: "+57 300 000 0000",
  whatsapp: "573000000000", // solo números, con indicativo
  correo: "hola@sobremesa.co",
  mapa: "https://www.google.com/maps/search/?api=1&query=Calle+45+%2322-18+Teusaquillo+Bogota",
  redes: [
    { nombre: "Instagram", url: "https://www.instagram.com/" },
    { nombre: "TikTok", url: "https://www.tiktok.com/" },
    { nombre: "Facebook", url: "https://www.facebook.com/" },
  ],
};

// EJEMPLO
export const horario = {
  corto: "Lun a sáb · 7 a.m.–10 p.m.",
  lineas: [
    { dias: "Lunes a sábado", horas: "7 a.m. – 10 p.m." },
    { dias: "Domingos y festivos", horas: "8 a.m. – 5 p.m." },
  ],
};

export const enlaceReserva = `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(
  "Hola, quiero reservar una mesa en Sobremesa."
)}`;

export const avisos = [
  `${contacto.direccion}, ${contacto.barrio}`,
  horario.corto,
  "Almuerzo del día desde $24.000",
];

export const franja = [
  "Ají de la casa",
  "Sin afán",
  "Sopa de olla",
  "Arepa recién asada",
  "Tinto después",
  "Mesa para todos",
  "Recetas de domingo",
];

/* PLATOS DESTACADOS — precios de EJEMPLO en pesos colombianos */
export type Destacado = {
  nombre: string;
  ingredientes: string[];
  texto: string;
  precio: string;
  unidad: string;
  imagen?: ClaveImagen;
  nota?: string;
  etiqueta?: string;
};

export const destacados: Destacado[] = [
  {
    nombre: "Ajiaco santafereño",
    ingredientes: ["Pollo", "Guascas", "Mazorca"],
    texto: "Tres papas, guascas frescas y la alcaparra aparte.",
    precio: "$32.000",
    unidad: "plato",
    imagen: "destacadoAjiaco",
    etiqueta: "El de siempre",
  },
  {
    nombre: "Posta negra",
    ingredientes: ["Res", "Panela", "Arroz de coco"],
    texto: "Seis horas de olla y una salsa oscura que pide pan.",
    precio: "$39.000",
    unidad: "plato",
    imagen: "destacadoPosta",
  },
  {
    nombre: "Jugo de lulo",
    ingredientes: ["Lulo", "Panela"],
    texto: "En agua o en leche, como lo pida.",
    precio: "$7.000",
    unidad: "vaso",
    nota: "el que pide todo el mundo",
  },
  {
    nombre: "Postre de natas",
    ingredientes: ["Leche", "Canela"],
    texto: "Receta de abuela, hecha cada mañana.",
    precio: "$11.000",
    unidad: "porción",
    nota: "para cerrar con calma",
  },
];

/* CARTA COMPLETA — precios de EJEMPLO */
export type Categoria = {
  nombre: [string, string];
  descripcion: string;
  columnas: string[];
  platos: { nombre: string; precios: string[] }[];
};

export const carta: Categoria[] = [
  {
    nombre: ["Para", "empezar"],
    descripcion: "Para picar mientras llega lo bueno.",
    columnas: ["1 und", "3 und"],
    platos: [
      { nombre: "Empanadas de pipián", precios: ["$4.000", "$11.000"] },
      { nombre: "Carimañolas de queso", precios: ["$4.500", "$12.500"] },
      { nombre: "Patacón con hogao", precios: ["$7.000", "$19.000"] },
      { nombre: "Arepa de chócolo con cuajada", precios: ["$9.500", "$26.000"] },
      { nombre: "Aborrajados de maduro", precios: ["$6.000", "$16.500"] },
    ],
  },
  {
    nombre: ["Sopas", "de olla"],
    descripcion: "Las que se demoran, las que valen.",
    columnas: ["Taza", "Plato"],
    platos: [
      { nombre: "Ajiaco santafereño", precios: ["$18.000", "$32.000"] },
      { nombre: "Sancocho de gallina", precios: ["$17.000", "$30.000"] },
      { nombre: "Mute santandereano", precios: ["$17.000", "$30.000"] },
      { nombre: "Crema de ahuyama", precios: ["$12.000", "$19.000"] },
      { nombre: "Changua (solo mañanas)", precios: ["$9.000", "$15.000"] },
    ],
  },
  {
    nombre: ["Platos", "fuertes"],
    descripcion: "Con arroz, tajada y lo que traiga el día.",
    columnas: ["Medio", "Completo"],
    platos: [
      { nombre: "Posta negra", precios: ["$26.000", "$39.000"] },
      { nombre: "Sobrebarriga criolla", precios: ["$24.000", "$36.000"] },
      { nombre: "Mojarra frita con patacón", precios: ["$25.000", "$38.000"] },
      { nombre: "Cazuela de frijoles", precios: ["$22.000", "$33.000"] },
      { nombre: "Arroz atollado", precios: ["$21.000", "$31.000"] },
    ],
  },
  {
    nombre: ["Bebidas", "de la casa"],
    descripcion: "Frutas de temporada y bebidas calientes.",
    columnas: ["Vaso", "Jarra"],
    platos: [
      { nombre: "Jugo de lulo", precios: ["$7.000", "$18.000"] },
      { nombre: "Limonada de coco", precios: ["$9.000", "$24.000"] },
      { nombre: "Aguapanela con limón", precios: ["$5.000", "$13.000"] },
      { nombre: "Chocolate santafereño", precios: ["$7.500", "$19.000"] },
      { nombre: "Tinto campesino", precios: ["$3.500", "$9.000"] },
    ],
  },
];

/* RUEDA DE ANTOJOS */
export type Antojo = {
  estado: string;
  titulo: string;
  plato: string;
  ingredientes: string[];
  texto: string;
  precio: string;
  unidad: string;
  imagen: ClaveImagen;
};

export const antojos: Antojo[] = [
  {
    estado: "Con frío",
    titulo: "Algo calientico",
    plato: "Sancocho de gallina",
    ingredientes: ["Gallina", "Yuca"],
    texto: "Leña, paciencia y arroz con aguacate al lado.",
    precio: "$30.000",
    unidad: "plato",
    imagen: "antojoCalientico",
  },
  {
    estado: "Con calor",
    titulo: "Algo fresco",
    plato: "Ceviche de camarón",
    ingredientes: ["Camarón", "Limón"],
    texto: "Salsa rosada, cebolla morada y galleta de soda.",
    precio: "$28.000",
    unidad: "copa",
    imagen: "antojoFresco",
  },
  {
    estado: "Con dulce",
    titulo: "Un antojito",
    plato: "Brevas con arequipe",
    ingredientes: ["Breva", "Cuajada"],
    texto: "Brevas caladas, arequipe de olla y queso fresco.",
    precio: "$12.000",
    unidad: "porción",
    imagen: "antojoDulce",
  },
  {
    estado: "En grupo",
    titulo: "Para la mesa",
    plato: "Picada de la casa",
    ingredientes: ["Chicharrón", "Morcilla"],
    texto: "Papa criolla, arepitas, chorizo y ají al gusto.",
    precio: "$46.000",
    unidad: "para 2",
    imagen: "antojoCompartir",
  },
];

/* MOMENTOS DEL DÍA — horas de EJEMPLO, coherentes con el horario */
export type Momento = {
  hora: string;
  franja: string;
  titulo: string;
  texto: string;
  icono: "pocillo" | "olla" | "mazorca" | "vela";
};

export const momentos: Momento[] = [
  {
    hora: "07:30",
    franja: "Desayuno",
    titulo: "Primer tinto",
    texto: "Changua, calentado y arepa recién salida del budare.",
    icono: "pocillo",
  },
  {
    hora: "12:30",
    franja: "Almuerzo",
    titulo: "Corrientazo",
    texto: "Sopa, seco y jugo del día. Cambia a diario: pregunta en la barra.",
    icono: "olla",
  },
  {
    hora: "16:00",
    franja: "Onces",
    titulo: "Chocolate y queso",
    texto: "Chocolate santafereño con almojábana tibia y queso para el pocillo.",
    icono: "mazorca",
  },
  {
    hora: "19:30",
    franja: "Cena",
    titulo: "La sobremesa",
    texto: "Platos para compartir y cocina abierta hasta las 9:30 p. m.",
    icono: "vela",
  },
];

/* LA CUENTA DE LA CASA (tiquete del manifiesto) */
export const cuenta = [
  { concepto: "Afán", valor: "$0" },
  { concepto: "Ají casero", valor: "Siempre" },
  { concepto: "Arepa", valor: "Recién asada" },
  { concepto: "Tinto al final", valor: "Claro que sí" },
];

/* ZONAS DEL LUGAR — x/y en % sobre la foto del salón */
export type Zona = {
  nombre: string;
  titulo: string;
  texto: string;
  etiquetas: string[];
  x: number;
  y: number;
};

export const zonas: Zona[] = [
  {
    nombre: "La barra",
    titulo: "Frente a los fogones",
    texto: "Para comer solo, ver la cocina en acción y tener el tinto a la mano.",
    etiquetas: ["#parauno", "#cocinaabierta"],
    x: 58,
    y: 52,
  },
  {
    nombre: "La ventana",
    titulo: "Luz de mediodía",
    texto: "Mesas para dos junto al ventanal. Las primeras que se llenan en el almuerzo.",
    etiquetas: ["#paradós", "#almuerzo"],
    x: 18,
    y: 38,
  },
  {
    nombre: "La mesa larga",
    titulo: "Para la familia entera",
    texto: "Doce puestos para cumpleaños, reencuentros y sobremesas sin reloj.",
    etiquetas: ["#engrupo", "#domingos"],
    x: 34,
    y: 78,
  },
  {
    nombre: "El rincón",
    titulo: "Para conversar",
    texto: "Dos mesas al fondo, luz baja y ningún televisor encendido.",
    etiquetas: ["#tarde", "#conversa"],
    x: 84,
    y: 30,
  },
];

/* REGLAS DE LA COCINA — frases de la casa (no son testimonios) */
export const reglas = [
  "El ají se hace todos los días, y si se acaba, se hace otra vez.",
  "Nadie le recoge el plato a quien sigue conversando.",
  "El ajiaco lleva guascas. La alcaparra va aparte y la crema la decide usted.",
  "Si viene con afán, le servimos rápido. Pero ojalá no venga con afán.",
];
