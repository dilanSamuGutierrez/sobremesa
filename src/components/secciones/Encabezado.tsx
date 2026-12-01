import Link from "next/link";
import { avisos, marca } from "@/datos/restaurante";
import { Aji } from "@/components/base/Doodles";
import { Marquee } from "@/components/base/Movimiento";

export const enlacesNav = [
  { texto: "Carta", href: "#carta" },
  { texto: "Lugar", href: "#lugar" },
  { texto: "Visítanos", href: "#visita" },
];

function Avisos() {
  return (
    <>
      {avisos.map((a) => (
        <span key={a} className="flex items-center gap-4 whitespace-nowrap">
          {a}
          <Aji className="size-4 text-cafe" />
        </span>
      ))}
    </>
  );
}

export default function Encabezado() {
  return (
    <header className="relative z-20">
      {/* Barra de avisos: estática en escritorio, en movimiento en móvil para no cortarse */}
      <div className="bg-lulo text-[14px] font-medium text-cafe">
        <div className="hidden h-9 items-center justify-center gap-4 md:flex">
          {avisos.map((a, i) => (
            <span key={a} className="flex items-center gap-4">
              {i > 0 && <Aji className="size-4" />}
              {a}
            </span>
          ))}
        </div>
        <Marquee segundos={22} className="h-9 gap-4 pr-4 md:hidden">
          <Avisos />
        </Marquee>
      </div>

      <div className="flex flex-col items-center gap-2 pt-7 md:pt-8">
        <Link href="/" aria-label={`${marca.nombre}, inicio`} className="font-display text-[44px] leading-none tracking-[-0.01em]">
          {marca.nombre}
        </Link>
        <nav aria-label="Principal">
          <ul className="flex gap-6 text-[18px] font-semibold">
            {enlacesNav.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2.5px] after:origin-left after:scale-x-0 after:rounded-full after:bg-lulo after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
