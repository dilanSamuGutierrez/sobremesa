import Image from "next/image";
import { imagenes } from "@/datos/imagenes";
import { destacados, type Destacado } from "@/datos/restaurante";
import { Contenedor, Etiqueta, Ingredientes, Precio } from "@/components/base/Piezas";
import { Aparecer, Palabras } from "@/components/base/Movimiento";
import { Cuchara, Onda, Vaso } from "@/components/base/Doodles";

function TarjetaFoto({ plato, alta = false }: { plato: Destacado; alta?: boolean }) {
  const img = imagenes[plato.imagen!];
  return (
    <article
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[20px] border-[2.5px] border-cafe bg-cafe p-6 text-masa md:p-8 ${
        alta ? "min-h-[520px] md:row-span-2 md:min-h-[640px]" : "min-h-[320px]"
      }`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cafe/85 via-cafe/25 to-transparent" />
      <Onda className={`absolute left-0 top-0 -z-10 w-10 text-cafe ${alta ? "h-44" : "h-40"}`} />
      {plato.etiqueta && (
        <span className="absolute left-6 top-6 rounded-full bg-lulo px-3.5 py-1 font-mano text-[18px] font-bold text-cafe md:left-8 md:top-8">
          {plato.etiqueta}
        </span>
      )}
      <Ingredientes items={plato.ingredientes} className="text-masa/90" />
      <h3 className="mt-1 font-display text-[clamp(34px,3.4vw,46px)] leading-[1.02]">{plato.nombre}</h3>
      <p className="mb-5 mt-2 max-w-[34ch] text-[16px] text-masa/90">{plato.texto}</p>
      <Precio valor={plato.precio} unidad={plato.unidad} claro />
    </article>
  );
}

function TarjetaColor({ plato, oscura = false }: { plato: Destacado; oscura?: boolean }) {
  const Icono = oscura ? Cuchara : Vaso;
  return (
    <article
      className={`flex min-h-[300px] flex-col justify-between rounded-[20px] border-[2.5px] border-cafe p-6 md:p-7 ${
        oscura ? "bg-cafe text-masa" : "bg-lulo text-cafe"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <Icono className={`size-[72px] ${oscura ? "text-lulo" : "text-cafe"}`} grosor={2.8} />
        <p className="max-w-[9ch] rotate-[4deg] text-right font-mano text-[20px] font-bold leading-[0.95]">{plato.nota}</p>
      </div>
      <div>
        <Ingredientes items={plato.ingredientes} className="opacity-90" />
        <h3 className="mt-1 font-display text-[32px] leading-[1.02]">{plato.nombre}</h3>
        <p className="mb-5 mt-1.5 text-[15px] opacity-90">{plato.texto}</p>
        <Precio valor={plato.precio} unidad={plato.unidad} claro={oscura} />
      </div>
    </article>
  );
}

export default function Destacados() {
  const [ajiaco, posta, jugo, natas] = destacados;
  return (
    <section aria-labelledby="titulo-destacados" className="pt-[clamp(96px,11vw,160px)]">
      <Contenedor>
        <div className="mb-12 grid items-end gap-6 md:grid-cols-[1fr_auto] md:mb-16">
          <div>
            <Etiqueta>De la cocina</Etiqueta>
            <Palabras className="font-display text-[clamp(46px,5.9vw,80px)] leading-[1]">
              <span id="titulo-destacados">
                Lo que más
                <br /> sale de la olla
              </span>
            </Palabras>
          </div>
          <Aparecer as="p" className="max-w-[30ch] text-[18px] leading-snug md:mb-3 md:mr-12">
            Sopas, platos fuertes y bebidas que la gente vuelve a pedir.
          </Aparecer>
        </div>

        <Aparecer grupo className="grid gap-4 md:grid-cols-2">
          <TarjetaFoto plato={ajiaco} alta />
          <TarjetaFoto plato={posta} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TarjetaColor plato={jugo} />
            <TarjetaColor plato={natas} oscura />
          </div>
        </Aparecer>
      </Contenedor>
    </section>
  );
}
