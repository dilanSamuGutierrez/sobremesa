"use client";
import Image from "next/image";
import { useState } from "react";
import { antojos } from "@/datos/restaurante";
import { imagenes } from "@/datos/imagenes";
import { Contenedor, Etiqueta, Ingredientes, Precio } from "@/components/base/Piezas";
import { Aparecer, Brotar, Palabras } from "@/components/base/Movimiento";
import { Aji, Chispas, Flecha } from "@/components/base/Doodles";

// Orden en la rejilla: arriba-izq, arriba-der, abajo-izq, abajo-der
const angulos = [-135, -45, 135, 45];
const giros = [-2.5, 2, 1.5, -2];

export default function Antojos() {
  const [activo, setActivo] = useState(0);
  const a = antojos[activo];
  const img = imagenes[a.imagen];

  return (
    <section aria-labelledby="titulo-antojos" className="corte-abajo bg-cafe pb-[clamp(130px,15vw,210px)] pt-[clamp(96px,11vw,160px)] text-masa">
      <Contenedor>
        <div className="relative mb-12 md:mb-16">
          <Etiqueta clara>Antojómetro</Etiqueta>
          <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
            <span id="titulo-antojos">
              ¿Qué se te
              <br /> antoja hoy?
            </span>
          </Palabras>
          <Brotar className="absolute right-[18%] top-4 hidden text-lulo md:block">
            <div className="relative">
              <Aji className="size-28 rotate-[-18deg]" />
              <Chispas className="absolute -left-8 -top-6 size-12" />
            </div>
          </Brotar>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr_minmax(300px,360px)] lg:gap-6">
          <div className="flex items-center gap-6">
            <p className="hidden w-6 shrink-0 font-semibold leading-tight [writing-mode:vertical-rl] rotate-180 text-[15px] md:block">
              Elige tu antojo.
              <br /> Nosotros hacemos el resto.
            </p>

            <Aparecer className="relative aspect-square w-[min(520px,calc(100vw-40px))] shrink-0 lg:w-[min(500px,38vw)]">
              <div role="group" aria-label="Elige un antojo" className="grid size-full grid-cols-2 gap-[3px] overflow-hidden rounded-full">
                {antojos.map((op, i) => {
                  const on = i === activo;
                  return (
                    <button
                      key={op.titulo}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActivo(i)}
                      className={`flex flex-col items-center justify-center gap-1 px-4 text-cafe transition-colors duration-500 ${
                        on ? "bg-lulo" : "bg-masa hover:bg-masa-2"
                      } ${i % 2 === 0 ? "pl-[7%]" : "pr-[7%]"}`}
                    >
                      <span className="font-mano text-[clamp(15px,1.5vw,19px)] font-semibold">{op.estado}</span>
                      <span className="font-display text-[clamp(18px,2vw,26px)] leading-none">{op.titulo}</span>
                    </button>
                  );
                })}
              </div>

              {/* Centro con flecha que apunta al antojo elegido */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 size-0 transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)]"
                style={{ transform: `rotate(${angulos[activo]}deg)` }}
              >
                <svg viewBox="0 0 60 24" className="pointer-events-none absolute left-[44px] top-[-12px] w-[clamp(44px,5vw,60px)] text-cafe">
                  <path d="M2 12h50M42 3l11 9-11 9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div aria-hidden className="absolute left-1/2 top-1/2 grid size-[clamp(64px,7vw,84px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-cafe bg-lulo text-cafe">
                <Aji className="size-8" />
              </div>
            </Aparecer>
          </div>

          <Flecha className="mx-auto hidden w-32 text-masa lg:block" grosor={3} />

          <div aria-live="polite">
            <article
              className="rounded-[24px] bg-masa p-3 pb-6 text-cafe transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)]"
              style={{ transform: `rotate(${giros[activo]}deg)` }}
            >
              <div key={a.imagen} className="animate-entrar">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-masa-2">
                  <Image src={img.src} alt={img.alt} fill sizes="360px" className="object-cover" />
                </div>
                <div className="px-4 pt-6">
                  <Ingredientes items={a.ingredientes} />
                  <h3 className="mt-1 font-display text-[34px] leading-none">{a.plato}</h3>
                  <p className="mb-5 mt-2 text-[16px]">{a.texto}</p>
                  <Precio valor={a.precio} unidad={a.unidad} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
