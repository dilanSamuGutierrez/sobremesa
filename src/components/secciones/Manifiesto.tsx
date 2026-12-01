import { contacto, cuenta, enlaceReserva, marca } from "@/datos/restaurante";
import { Boton, Contenedor, Etiqueta } from "@/components/base/Piezas";
import { Aparecer, Brotar, Palabras } from "@/components/base/Movimiento";
import { Aji } from "@/components/base/Doodles";

export default function Manifiesto() {
  return (
    <section aria-labelledby="titulo-manifiesto" className="corte-arriba bg-cafe pb-[clamp(96px,11vw,150px)] pt-[clamp(130px,15vw,210px)] text-masa">
      <Contenedor className="grid items-center gap-14 lg:grid-cols-[1fr_auto_auto] lg:gap-10">
        <div>
          <Etiqueta clara>Lo que importa</Etiqueta>
          <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
            <span id="titulo-manifiesto">
              Comida de casa,
              <br /> mesa sin
              <br /> <span className="text-lulo">afán.</span>
            </span>
          </Palabras>
          <Aparecer as="p" className="mt-6 max-w-[36ch] text-[18px] leading-snug text-masa/90">
            Abrimos {marca.nombre} para cocinar las recetas de siempre con calma, buen producto y sin ponerle prisa a nadie.
          </Aparecer>
          <Aparecer className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Boton href={enlaceReserva} externo className="hover:text-masa">
              Reservar por WhatsApp
            </Boton>
            <Boton href={contacto.mapa} externo variante="contorno-claro">
              Cómo llegar
            </Boton>
          </Aparecer>
        </div>

        <div className="relative hidden h-40 w-36 lg:block" aria-hidden>
          <Brotar className="absolute bottom-0 right-2 text-lulo">
            <Aji className="size-24 rotate-[-30deg]" />
          </Brotar>
          <Brotar retraso={0.15} className="absolute left-2 top-6 text-lulo/80">
            <Aji className="size-12 rotate-[20deg]" />
          </Brotar>
          <Brotar retraso={0.3} className="absolute right-6 top-0 text-lulo/60">
            <Aji className="size-8 rotate-[-60deg]" />
          </Brotar>
        </div>

        <Aparecer className="mx-auto w-full max-w-[380px] rotate-[3deg] lg:mx-0">
          <div className="tiquete bg-masa px-8 pb-10 pt-11 text-cafe shadow-[0_30px_60px_-30px_rgb(0_0_0/.6)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-[38px] leading-none">{marca.nombre}</p>
                <p className="mt-1 font-mano text-[19px] font-semibold">La cuenta de la casa</p>
              </div>
              <Aji className="size-10 text-lulo" />
            </div>
            <dl className="mt-6 border-y-[2.5px] border-cafe/15 py-4 text-[15px]">
              {cuenta.map((c) => (
                <div key={c.concepto} className="flex justify-between py-1.5">
                  <dt className="font-medium">{c.concepto}</dt>
                  <dd className="font-bold">{c.valor}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-baseline justify-between border-b-[2.5px] border-cafe/15 py-4">
              <span className="text-[15px] font-medium">Total</span>
              <span className="font-display text-[26px]">Una tarde larga</span>
            </div>
            <div aria-hidden className="codigo-barras mx-auto mt-7 h-14 w-48" />
            <p className="mt-3 flex items-center justify-center gap-2 font-mano text-[18px] font-semibold">
              <Aji className="size-4" /> ¡Gracias, vuelva pronto!
            </p>
          </div>
        </Aparecer>
      </Contenedor>
    </section>
  );
}
