"use client";
import { useRef, useState } from "react";
import { momentos } from "@/datos/restaurante";
import { Boton, Contenedor, Etiqueta } from "@/components/base/Piezas";
import { Aparecer, Palabras } from "@/components/base/Movimiento";
import { Flecha, iconosMomento } from "@/components/base/Doodles";

function Digitos({ hora }: { hora: string }) {
  return (
    <p
      key={hora}
      aria-label={hora}
      className="flex items-center font-display text-[clamp(92px,15.5vw,236px)] leading-[0.82] tracking-[-0.02em] text-lulo"
    >
      {hora.split("").map((c, i) =>
        c === ":" ? (
          <span key={i} aria-hidden className="mx-[0.06em] flex h-[0.62em] flex-col justify-between">
            <span className="block size-[0.14em] rounded-[0.03em] bg-masa" />
            <span className="block size-[0.14em] rounded-[0.03em] bg-masa" />
          </span>
        ) : (
          <span key={i} aria-hidden className="inline-block animate-entrar" style={{ animationDelay: `${i * 60}ms` }}>
            {c}
          </span>
        )
      )}
    </p>
  );
}

export default function Reloj() {
  const [activo, setActivo] = useState(0);
  const pestanas = useRef<(HTMLButtonElement | null)[]>([]);
  const m = momentos[activo];
  const Icono = iconosMomento[m.icono];

  const teclado = (e: React.KeyboardEvent) => {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!paso) return;
    e.preventDefault();
    const n = (activo + paso + momentos.length) % momentos.length;
    setActivo(n);
    pestanas.current[n]?.focus();
  };

  return (
    <section aria-labelledby="titulo-reloj" className="pb-[clamp(96px,11vw,160px)] pt-[clamp(40px,5vw,72px)]">
      <Contenedor>
        <div className="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1fr_auto]">
          <div>
            <Etiqueta>Hora de comer</Etiqueta>
            <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
              <span id="titulo-reloj">
                A la hora que sea,
                <br /> hay mesa
              </span>
            </Palabras>
          </div>
          <Aparecer as="p" className="max-w-[30ch] text-[18px] leading-snug md:mb-3 md:mr-12">
            Madruga, almuerza o pasa a las onces: la cocina abre temprano.
          </Aparecer>
        </div>

        <Aparecer className="overflow-hidden rounded-[24px] border-[2.5px] border-cafe bg-cafe text-masa">
          <div
            id="panel-momento"
            role="tabpanel"
            aria-labelledby={`pestana-${activo}`}
            className="grid gap-8 px-6 pb-10 pt-6 md:grid-cols-[1.25fr_1fr] md:items-center md:px-8 md:pb-14"
          >
            <div>
              <p className="mb-6 flex items-center gap-3 font-mano text-[20px] font-semibold">
                <span className="text-masa/60">0{activo + 1}</span> {m.franja}
              </p>
              <Digitos hora={m.hora} />
            </div>
            <div key={m.hora} className="animate-entrar">
              <Icono className="mb-5 size-20 text-lulo" grosor={2.6} />
              <h3 className="font-display text-[clamp(36px,3.6vw,50px)] leading-none">{m.titulo}</h3>
              <p className="mt-3 max-w-[32ch] text-[17px] text-masa/90">{m.texto}</p>
            </div>
          </div>

          <div role="tablist" aria-label="Momentos del día" onKeyDown={teclado} className="grid grid-cols-2 gap-[2.5px] bg-cafe md:grid-cols-4">
            {momentos.map((mo, i) => {
              const on = i === activo;
              const Ico = iconosMomento[mo.icono];
              return (
                <button
                  key={mo.hora}
                  ref={(el) => {
                    pestanas.current[i] = el;
                  }}
                  id={`pestana-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="panel-momento"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActivo(i)}
                  className={`flex items-start justify-between gap-3 px-6 py-5 text-left text-cafe transition-colors duration-300 ${
                    on ? "bg-lulo" : "bg-masa hover:bg-masa-2"
                  }`}
                >
                  <span>
                    <span className="block font-mano text-[17px] font-semibold tabular-nums">{mo.hora}</span>
                    <span className="block font-display text-[clamp(22px,2vw,28px)] leading-tight">{mo.franja}</span>
                  </span>
                  <Ico className="size-9 shrink-0" grosor={3.4} />
                </button>
              );
            })}
          </div>
        </Aparecer>

        <div className="mt-8 flex items-center justify-end gap-4">
          <Flecha className="hidden w-24 rotate-[8deg] text-cafe sm:block" grosor={3} />
          <Boton href="#carta">Ver la carta</Boton>
        </div>
      </Contenedor>
    </section>
  );
}
