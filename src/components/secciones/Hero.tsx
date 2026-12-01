"use client";
import Image from "next/image";
import { useRef } from "react";
import { imagenes } from "@/datos/imagenes";
import { destacados } from "@/datos/restaurante";
import { Boton, Ingredientes } from "@/components/base/Piezas";
import { Brotar, Palabras } from "@/components/base/Movimiento";
import { Flecha, Hoja, Mazorca, Olla } from "@/components/base/Doodles";
import { gsap, useGSAP, reducido } from "@/lib/gsap";

export default function Hero() {
  const plato = useRef<HTMLDivElement>(null);
  const ajiaco = destacados[0];

  useGSAP(() => {
    if (reducido() || !plato.current) return;
    gsap.fromTo(plato.current, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3, ease: "power3.out", delay: 0.55 });
  });

  return (
    <section aria-labelledby="titulo-hero" className="relative overflow-hidden pt-12 md:pt-16">
      <Brotar alCargar className="absolute left-[6%] top-14 hidden text-lulo md:block">
        <Olla className="size-[clamp(80px,9vw,130px)] -rotate-12" />
      </Brotar>
      <Brotar alCargar retraso={0.15} className="absolute right-[7%] top-16 hidden text-lulo md:block">
        <Mazorca className="size-[clamp(80px,9vw,130px)] rotate-[14deg]" />
      </Brotar>

      <div className="relative mx-auto flex max-w-[900px] flex-col items-center px-5 text-center">
        <Brotar alCargar className="mb-3 text-lulo md:hidden">
          <Olla className="size-16" />
        </Brotar>
        <Palabras
          as="h1"
          alCargar
          className="font-display text-[clamp(50px,7.6vw,104px)] leading-[1] tracking-[-0.01em]"
        >
          <span id="titulo-hero">
            Cocina de casa,
            <br /> servida sin afán
          </span>
        </Palabras>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Boton href="#carta">Ver la carta</Boton>
          <Boton href="#visita" variante="contorno">
            Cómo llegar
          </Boton>
        </div>
      </div>

      {/* Plato protagonista, cortado por la franja como el vaso de la referencia */}
      <div className="relative mx-auto mt-12 h-[clamp(190px,22vw,300px)] w-[min(780px,94vw)]">
        <div className="absolute -left-[30%] top-6 hidden w-[230px] border-l-[3px] border-lulo pl-4 text-left xl:block">
          <Brotar alCargar retraso={0.4} className="origin-left">
            <p className="font-display text-[24px] leading-tight">{ajiaco.nombre}</p>
            <Ingredientes items={ajiaco.ingredientes.slice(0, 2)} className="mt-1 text-[14px]" />
            <p className="mt-2 flex items-center gap-2 text-[15px] font-bold tabular-nums">
              {ajiaco.precio}
              <span className="rounded bg-cafe/10 px-1.5 py-0.5 text-[11px]">{ajiaco.unidad}</span>
            </p>
          </Brotar>
          <Flecha className="absolute -right-24 top-10 w-24 -scale-x-100 rotate-[200deg] text-cafe" grosor={2.6} />
        </div>

        <Brotar alCargar retraso={0.5} className="absolute right-[2%] -top-8 z-10 flex rotate-[8deg] items-center gap-2 text-cafe xl:-right-[22%] xl:top-4">
          <Hoja className="size-10 text-lulo" />
          <span className="font-mano text-[24px] font-bold leading-[0.95]">
            con guascas
            <br /> de verdad
          </span>
        </Brotar>

        <div ref={plato} className="absolute inset-x-0 top-0 aspect-[16/10]">
          <Image
            src={imagenes.hero.src}
            alt={imagenes.hero.alt}
            fill
            preload
            sizes="(min-width: 768px) 780px, 94vw"
            className="object-contain object-top"
          />
        </div>
      </div>
    </section>
  );
}
