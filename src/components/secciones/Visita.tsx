import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { contacto, enlaceReserva, horario } from "@/datos/restaurante";
import { imagenes, type ClaveImagen } from "@/datos/imagenes";
import { Contenedor, Etiqueta } from "@/components/base/Piezas";
import { Aparecer, Brotar, Palabras } from "@/components/base/Movimiento";
import { Chispas, Flecha, Pin, Pocillo } from "@/components/base/Doodles";

function Foto({ clave, className }: { clave: ClaveImagen; className?: string }) {
  const img = imagenes[clave];
  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-masa-2 ${className ?? ""}`}>
      <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
    </div>
  );
}

const tarjeta = "rounded-[24px] bg-masa p-3 text-cafe";

export default function Visita() {
  return (
    <section id="visita" aria-labelledby="titulo-visita" className="corte-ambos scroll-mt-0 bg-cafe pb-[clamp(140px,15vw,210px)] pt-[clamp(140px,15vw,210px)] text-masa">
      <Contenedor>
        <div className="relative mb-14 flex flex-col items-center text-center md:mb-16">
          <Etiqueta clara>Te esperamos</Etiqueta>
          <div className="relative">
            <Brotar className="absolute -left-14 -top-4 hidden text-lulo md:block">
              <Chispas className="size-12 -scale-x-100" />
            </Brotar>
            <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
              <span id="titulo-visita">
                Date una vuelta.
                <br /> Pásate cuando quieras
              </span>
            </Palabras>
            <Brotar retraso={0.4} className="absolute -bottom-10 -right-20 hidden text-lulo md:block">
              <Flecha className="w-24 rotate-[30deg]" grosor={3} />
            </Brotar>
          </div>
        </div>

        <Aparecer grupo className="grid gap-4 md:grid-cols-[1fr_1.25fr_0.8fr]">
          <div className={`${tarjeta} min-h-[420px] md:min-h-0`}>
            <Foto clave="visitaMesa" className="size-full min-h-[400px]" />
          </div>

          <div className="grid gap-4">
            <figure className={`${tarjeta} pb-5`}>
              <Foto clave="visitaGente" className="aspect-[16/10]" />
              <figcaption className="px-3 pt-4 font-mano text-[22px] font-bold">La sobremesa del domingo</figcaption>
            </figure>
            <div className="grid grid-cols-[1fr_auto] gap-4">
              <a
                href={contacto.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[24px] bg-lulo p-6 text-cafe"
              >
                <span className="font-mano text-[19px] font-semibold">Estamos aquí</span>
                <Pin className="absolute right-5 top-5 size-16 transition-transform duration-500 group-hover:-translate-y-1.5" grosor={3} />
                <span className="font-display text-[clamp(24px,2.2vw,30px)] leading-[1.05]">
                  {contacto.direccion}
                  <br />
                  <span className="opacity-80">{contacto.barrio}</span>
                </span>
              </a>
              <a
                href={enlaceReserva}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribir por WhatsApp"
                className="grid w-[clamp(84px,8vw,104px)] place-items-center rounded-[24px] bg-lulo text-cafe transition-colors duration-300 hover:bg-masa"
              >
                <MessageCircle size={36} strokeWidth={2.2} />
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="flex items-start justify-between gap-3 rounded-[24px] bg-masa p-6 text-cafe">
              <div>
                <p className="font-mano text-[19px] font-semibold">Abierto</p>
                {horario.lineas.map((l) => (
                  <p key={l.dias} className="mt-2 leading-tight">
                    <span className="block text-[14px] font-medium">{l.dias}</span>
                    <span className="font-display text-[22px]">{l.horas}</span>
                  </p>
                ))}
              </div>
              <Pocillo className="size-14 shrink-0 rotate-[8deg]" grosor={3} />
            </div>
            <div className={`${tarjeta} min-h-[260px]`}>
              <Foto clave="visitaOnces" className="size-full min-h-[240px]" />
            </div>
          </div>
        </Aparecer>
      </Contenedor>
    </section>
  );
}
