import { carta } from "@/datos/restaurante";
import { Contenedor } from "@/components/base/Piezas";
import { Aparecer, Brotar, Palabras } from "@/components/base/Movimiento";
import { Cuchara } from "@/components/base/Doodles";

export default function Carta() {
  return (
    <section id="carta" aria-labelledby="titulo-carta" className="scroll-mt-6 py-[clamp(96px,11vw,160px)]">
      <Contenedor>
        <div className="mb-14 flex flex-col items-center text-center md:mb-20">
          <Brotar className="mb-4 text-lulo">
            <Cuchara className="size-[88px] rotate-[18deg]" />
          </Brotar>
          <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
            <span id="titulo-carta">
              Toda la carta
              <br /> de la casa
            </span>
          </Palabras>
        </div>

        <div className="mx-auto grid max-w-[1000px] gap-x-[clamp(40px,9vw,120px)] gap-y-16 md:grid-cols-2">
          {carta.map((cat) => (
            <div key={cat.nombre.join(" ")}>
              <h3 className="font-display text-[clamp(28px,2.6vw,34px)] leading-none">
                {cat.nombre[0]} <span className="text-cafe-2/70">{cat.nombre[1]}</span>
              </h3>
              <div className="mt-3 flex items-end gap-3 border-b-[2.5px] border-cafe/15 pb-3 text-[13px] font-medium">
                <p className="flex-1">{cat.descripcion}</p>
                {cat.columnas.map((c) => (
                  <span key={c} className="w-[68px] text-right sm:w-20">
                    {c}
                  </span>
                ))}
              </div>
              <Aparecer as="ul" grupo className="pt-2">
                {cat.platos.map((p) => (
                  <li key={p.nombre} className="flex items-baseline gap-3 py-2 text-[17px]">
                    <span className="flex-1 font-semibold">{p.nombre}</span>
                    {p.precios.map((pr, i) => (
                      <span key={i} className="w-[68px] text-right text-[14px] font-semibold tabular-nums sm:w-20">
                        {pr}
                      </span>
                    ))}
                  </li>
                ))}
              </Aparecer>
            </div>
          ))}
        </div>
        <p className="mt-14 text-center font-mano text-[20px] font-semibold text-cafe/70">Precios de ejemplo, en pesos colombianos.</p>
      </Contenedor>
    </section>
  );
}
