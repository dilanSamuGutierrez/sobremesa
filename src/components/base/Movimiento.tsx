"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

type Etiqueta = React.ElementType;

/* Titular que entra palabra por palabra: sube, gira un poco y se aclara.
   Es el movimiento de los titulares de la referencia. */
export function Palabras({
  as = "h2",
  alCargar = false,
  retraso = 0,
  className,
  children,
}: {
  as?: Etiqueta;
  alCargar?: boolean;
  retraso?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (reducido()) {
        gsap.set(el, { opacity: 1 });
        return;
      }
      SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit: (s) => {
          gsap.set(el, { opacity: 1 });
          return gsap.from(s.words, {
            yPercent: 60,
            rotate: 4,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.07,
            delay: (alCargar ? 0.15 : 0) + retraso,
            scrollTrigger: alCargar ? undefined : { trigger: el, start: "top 86%", once: true },
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} data-revelar className={className}>
      {children}
    </Tag>
  );
}

/* Bloque que sube y aparece. Con grupo, los hijos entran en cascada (filas de la carta, tarjetas). */
export function Aparecer({
  grupo = false,
  as = "div",
  retraso = 0,
  className,
  children,
  ...resto
}: {
  grupo?: boolean;
  as?: Etiqueta;
  retraso?: number;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (reducido()) {
        gsap.set(el, { opacity: 1 });
        return;
      }
      const objetivo = grupo ? Array.from(el.children) : el;
      if (grupo) gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        objetivo,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: grupo ? 0.09 : 0,
          delay: retraso,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} data-revelar className={className} {...resto}>
      {children}
    </Tag>
  );
}

/* Doodle que "brota": escala y giro con rebote */
export function Brotar({
  retraso = 0,
  alCargar = false,
  className,
  children,
}: {
  retraso?: number;
  alCargar?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (reducido()) {
      gsap.set(el, { opacity: 1 });
      return;
    }
    gsap.fromTo(
      el,
      { scale: 0.3, rotate: -24, opacity: 0 },
      {
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 0.9,
        ease: "back.out(2.2)",
        delay: (alCargar ? 0.6 : 0.1) + retraso,
        scrollTrigger: alCargar ? undefined : { trigger: el, start: "top 90%", once: true },
      }
    );
  });
  return (
    <div ref={ref} data-revelar aria-hidden className={className}>
      {children}
    </div>
  );
}

/* Franja infinita. Duplica el contenido para que el bucle no tenga cortes. */
export function Marquee({
  segundos = 40,
  reversa = false,
  className,
  children,
}: {
  segundos?: number;
  reversa?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const pista = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    gsap.fromTo(
      pista.current,
      { xPercent: reversa ? -50 : 0 },
      { xPercent: reversa ? 0 : -50, duration: segundos, ease: "none", repeat: -1 }
    );
  });
  const copia = <div className="flex shrink-0 items-center gap-[inherit] pr-[inherit]">{children}</div>;
  return (
    <div className={`flex overflow-hidden ${className ?? ""}`}>
      <div ref={pista} className="flex w-max shrink-0 gap-[inherit]">
        {copia}
        <div aria-hidden className="contents gap-[inherit] pr-[inherit]">
          {copia}
        </div>
      </div>
    </div>
  );
}
