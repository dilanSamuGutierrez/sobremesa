import { franja } from "@/datos/restaurante";
import { Aji } from "@/components/base/Doodles";
import { Marquee } from "@/components/base/Movimiento";

/* Franja lulo con frases de la casa, separadas por ajíes */
export default function Franja({ reversa = false }: { reversa?: boolean }) {
  return (
    <div className="relative z-10 bg-lulo py-4 text-cafe md:py-5" role="presentation">
      <Marquee segundos={36} reversa={reversa} className="gap-7 pr-7">
        {franja.map((f) => (
          <span key={f} className="flex items-center gap-7 whitespace-nowrap font-display text-[clamp(22px,2.2vw,30px)] leading-none">
            <Aji className="size-6" />
            {f}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
