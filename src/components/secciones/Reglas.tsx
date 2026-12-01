"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { reglas } from "@/datos/restaurante";
import { Contenedor } from "@/components/base/Piezas";
import { Brotar } from "@/components/base/Movimiento";
import { Aji, Comillas } from "@/components/base/Doodles";

/* En lugar de testimonios inventados: las reglas de la cocina, firmadas por la casa */
export default function Reglas() {
  const [i, setI] = useState(0);
  const mover = (paso: number) => setI((n) => (n + paso + reglas.length) % reglas.length);
  const flecha =
    "grid size-12 place-items-center rounded-full border-[2.5px] border-cafe text-cafe transition-colors duration-300 hover:bg-cafe hover:text-masa";

  return (
    <section aria-labelledby="titulo-reglas" className="pb-[clamp(110px,12vw,170px)] pt-[clamp(40px,5vw,70px)]">
      <Contenedor className="flex flex-col items-center text-center">
        <h2 id="titulo-reglas" className="sr-only">
          Reglas de la cocina
        </h2>
        <Brotar className="mb-8 text-lulo">
          <Comillas className="size-20" />
        </Brotar>
        <div aria-live="polite" className="grid min-h-[3.3em] max-w-[760px] place-items-center font-display text-[clamp(32px,4.4vw,58px)] leading-[1.06]">
          <blockquote key={i} className="animate-entrar">
            <p>{reglas[i]}</p>
          </blockquote>
        </div>
        <p className="mt-8 flex items-center gap-3 text-[17px] font-medium">
          <Aji className="size-5 text-lulo" />
          <span className="font-mano text-[20px] font-bold tabular-nums">Regla {String(i + 1).padStart(2, "0")}</span>
          <span aria-hidden>—</span> La cocina
        </p>
        <div className="mt-12 flex gap-2">
          <button type="button" aria-label="Regla anterior" onClick={() => mover(-1)} className={flecha}>
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <button type="button" aria-label="Regla siguiente" onClick={() => mover(1)} className={flecha}>
            <ArrowRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </Contenedor>
    </section>
  );
}
