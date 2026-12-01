"use client";
import Image from "next/image";
import { useState } from "react";
import { zonas } from "@/datos/restaurante";
import { imagenes } from "@/datos/imagenes";
import { Contenedor, Etiqueta } from "@/components/base/Piezas";
import { Aparecer, Palabras } from "@/components/base/Movimiento";
import { Hoja, Olla, Pocillo, Vela } from "@/components/base/Doodles";

const iconos = [Olla, Hoja, Pocillo, Vela];
const num = (i: number) => String(i + 1).padStart(2, "0");

export default function Lugar() {
  const [activa, setActiva] = useState(0);
  const z = zonas[activa];
  const Icono = iconos[activa];

  return (
    <section id="lugar" aria-labelledby="titulo-lugar" className="scroll-mt-6 pb-[clamp(80px,9vw,130px)] pt-[clamp(96px,11vw,160px)]">
      <Contenedor>
        <div className="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_auto]">
          <div>
            <Etiqueta>Siéntate</Etiqueta>
            <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
              <span id="titulo-lugar">
                Pide otro tinto.
                <br /> Aquí no hay afán
              </span>
            </Palabras>
          </div>
          <Aparecer as="p" className="max-w-[30ch] text-[18px] leading-snug md:mb-3 md:mr-12">
            Ven por un plato y quédate lo que quieras. Hay mesa para cada plan.
          </Aparecer>
        </div>

        <Aparecer className="grid overflow-hidden rounded-[22px] border-[2.5px] border-cafe bg-lulo md:grid-cols-[1.65fr_1fr]">
          <div className="relative min-h-[340px] bg-masa-2 md:min-h-[640px]">
            <Image src={imagenes.lugar.src} alt={imagenes.lugar.alt} fill sizes="(min-width: 768px) 62vw, 100vw" className="object-cover" />
            {zonas.map((zo, i) => {
              const on = i === activa;
              return (
                <button
                  key={zo.nombre}
                  type="button"
                  onClick={() => setActiva(i)}
                  aria-label={`Ver ${zo.nombre}`}
                  aria-pressed={on}
                  style={{ left: `${zo.x}%`, top: `${zo.y}%` }}
                  className={`absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] text-[14px] font-bold tabular-nums transition-all duration-300 md:size-12 ${
                    on ? "scale-110 animate-latir border-masa bg-lulo text-cafe" : "border-transparent bg-masa text-cafe hover:scale-110"
                  }`}
                >
                  {num(i)}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col border-t-[2.5px] border-cafe md:border-l-[2.5px] md:border-t-0">
            <div key={activa} className="flex-1 animate-entrar p-7 md:p-8" aria-live="polite">
              <p className="mb-5 font-mano text-[18px] font-semibold">
                {num(activa)} / {num(zonas.length - 1)}
              </p>
              <Icono className="mb-4 size-16" grosor={2.8} />
              <h3 className="font-display text-[clamp(34px,3.2vw,44px)] leading-none">{z.titulo}</h3>
              <p className="mt-3 max-w-[30ch] text-[16px]">{z.texto}</p>
              <p className="mt-4 flex gap-4 font-mano text-[19px] font-semibold">
                {z.etiquetas.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </p>
            </div>
            <ul>
              {zonas.map((zo, i) => {
                const on = i === activa;
                return (
                  <li key={zo.nombre} className="border-t-[2.5px] border-cafe/25">
                    <button
                      type="button"
                      onClick={() => setActiva(i)}
                      aria-pressed={on}
                      className={`flex w-full items-baseline gap-3 px-7 py-4 text-left transition-colors duration-300 md:px-8 ${
                        on ? "bg-cafe text-masa" : "text-cafe hover:bg-cafe/10"
                      }`}
                    >
                      <span className="font-mano text-[17px] font-semibold">{num(i)}</span>
                      <span className="font-display text-[clamp(22px,2vw,28px)] leading-tight">{zo.nombre}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Aparecer>
      </Contenedor>
    </section>
  );
}
