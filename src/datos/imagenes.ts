/*
  RUTAS DE IMÁGENES — un solo lugar para reemplazarlas.
  Todas viven en /public/imagenes. Para cambiar una foto basta con
  sobrescribir el archivo con el mismo nombre (ver IMAGENES.md).
  Los archivos actuales son placeholders locales.
*/

export const imagenes = {
  hero: { src: "/imagenes/hero-ajiaco.png", alt: "Plato hondo de ajiaco santafereño visto desde arriba" },

  destacadoAjiaco: { src: "/imagenes/destacado-ajiaco.jpg", alt: "Ajiaco servido con mazorca, alcaparras y crema aparte" },
  destacadoPosta: { src: "/imagenes/destacado-posta.jpg", alt: "Posta negra en tajadas con arroz de coco" },

  antojoCalientico: { src: "/imagenes/antojo-sancocho.jpg", alt: "Sancocho de gallina humeante en plato de barro" },
  antojoFresco: { src: "/imagenes/antojo-ceviche.jpg", alt: "Ceviche de camarón en copa con limón" },
  antojoCompartir: { src: "/imagenes/antojo-picada.jpg", alt: "Picada para compartir sobre tabla de madera" },
  antojoDulce: { src: "/imagenes/antojo-brevas.jpg", alt: "Brevas con arequipe y queso fresco" },

  lugar: { src: "/imagenes/lugar-salon.jpg", alt: "Salón del restaurante con barra, mesas de madera y luz de tarde" },

  visitaMesa: { src: "/imagenes/visita-mesa.jpg", alt: "Mesa servida con varios platos y bebidas" },
  visitaGente: { src: "/imagenes/visita-sobremesa.jpg", alt: "Dos personas conversando en una mesa después de comer" },
  visitaOnces: { src: "/imagenes/visita-onces.jpg", alt: "Chocolate santafereño con almojábana y queso" },
} as const;

export type ClaveImagen = keyof typeof imagenes;
