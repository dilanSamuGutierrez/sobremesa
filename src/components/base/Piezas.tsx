import Link from "next/link";

/* Contenedor de la referencia: 1328 px con 64 px de margen en escritorio */
export function Contenedor({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1328px] px-5 md:px-10 lg:px-16 ${className ?? ""}`}>{children}</div>;
}

/* Etiqueta manuscrita con punto de color (sobre cada titular) */
export function Etiqueta({ children, clara = false, className }: { children: React.ReactNode; clara?: boolean; className?: string }) {
  return (
    <p
      className={`mb-3 flex items-center gap-2.5 font-mano text-[22px] font-semibold leading-none ${
        clara ? "text-masa" : "text-cafe"
      } ${className ?? ""}`}
    >
      <span aria-hidden className="size-2 rounded-full bg-lulo" />
      {children}
    </p>
  );
}

type Variante = "lulo" | "contorno" | "contorno-claro";

const estilos: Record<Variante, string> = {
  // relleno lulo → al pasar el cursor queda solo el contorno (como en la referencia)
  lulo: "border-lulo bg-lulo text-cafe hover:bg-transparent",
  contorno: "border-cafe text-cafe hover:bg-cafe hover:text-masa",
  "contorno-claro": "border-masa text-masa hover:bg-masa hover:text-cafe",
};

export function Boton({
  href,
  children,
  variante = "lulo",
  externo = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
}) {
  const clase = `inline-flex min-h-[60px] items-center justify-center rounded-[20px] border-[2.5px] px-7 text-[17px] font-bold transition-colors duration-300 ${estilos[variante]} ${className ?? ""}`;
  if (externo)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={clase}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={clase}>
      {children}
    </Link>
  );
}

/* Precio con unidad en cápsula: "$32.000 [plato]" */
export function Precio({ valor, unidad, claro = false }: { valor: string; unidad: string; claro?: boolean }) {
  return (
    <p className="flex items-center gap-2 text-[22px] font-bold tabular-nums leading-none">
      {valor}
      <span className={`rounded-md px-1.5 py-1 text-[11px] font-semibold ${claro ? "bg-white/20" : "bg-cafe/10"}`}>{unidad}</span>
    </p>
  );
}

/* Ingredientes separados por punto: "Pollo · Guascas · Mazorca" */
export function Ingredientes({ items, className }: { items: string[]; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-[15px] font-medium ${className ?? ""}`}>
      {items.map((i, n) => (
        <span key={i} className="flex items-center gap-2">
          {n > 0 && <span aria-hidden className="size-1 rounded-full bg-current" />}
          {i}
        </span>
      ))}
    </p>
  );
}
