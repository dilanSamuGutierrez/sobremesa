/* Doodles propios de Sobremesa: trazo a mano alzada, color heredado (currentColor). */

type Props = { className?: string; grosor?: number };

const trazo = (grosor = 3.2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: grosor,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function Olla({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M15 39c1 16 9 25 25 25s24-9 25-25" />
        <path d="M9 38.5c20-1.6 42-1.4 62 .4" />
        <path d="M15 43c-6-.6-8.5 5.2-2.4 7" />
        <path d="M65 43c6-.6 8.5 5.2 2.4 7" />
        <path d="M30 30c-4.5-4.5 3.5-7.5-.5-13.5" />
        <path d="M40.5 28c-4.5-5 4-8.5-.5-15.5" />
        <path d="M51 30c-4.5-4.5 3.5-7.5-.5-13.5" />
        <path d="M27 50c3 5 8 7 13 7" opacity=".55" />
      </g>
    </svg>
  );
}

export function Pocillo({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M18 31.5c11-1 25-1 36 .3-.2 4.4-.4 9-.9 13C52 53 46 58.5 36 58.5S20.4 53 19 45c-.7-4.3-1-9-1-13.5Z" />
        <path d="M54 36c9-1.5 10 11.5 0 11.8" />
        <path d="M10 64c13 5.5 47 5 59-.5" />
        <path d="M31 23c-3-4 3-6.5 0-11" />
        <path d="M41 23c-3-4 3-6.5 0-11" />
        <path d="M30 41.5h.1M43 41.5h.1" strokeWidth={4.5} />
        <path d="M33 47c2.5 2.6 6.4 2.6 8.6 0" />
      </g>
    </svg>
  );
}

export function Mazorca({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M40 9c10 .5 14 15 13.5 29S48 63 40 63s-13.8-11-13.6-25S30 8.5 40 9Z" />
        <path d="M31 24h18M29 34h22M29 44h22M31.5 54h17M40 11v50" opacity=".8" />
        <path d="M27 49c-10 7-11 19-5 26 5-6 10-9.5 18-10" />
        <path d="M53 49c10 7 11 19 5 26-5-6-10-9.5-18-10" />
      </g>
    </svg>
  );
}

export function Vela({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M31 35.5c6-.8 12-.8 18 0l.6 33.5c-6.4.6-12.8.6-19.2 0L31 35.5Z" />
        <path d="M40 12c7 8.5 7 15.5 0 18-7-2.5-7-9.5 0-18Z" />
        <path d="M40 30v5" />
        <path d="M49.5 41c-3.6.4-3.2 7 0 8" />
        <path d="M22 70c12 2.6 24 2.6 36 0" />
      </g>
    </svg>
  );
}

export function Cuchara({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M52 6c10 3 13 14 9 23s-13 13-20 10-9-13-5-21S44 3.6 52 6Z" />
        <path d="M44.5 14.5c-2.6 4-3 9.5-.6 13" opacity=".55" />
        <path d="M40.5 38 22.5 71.5c-1.4 2.6 2.2 4.6 3.8 2.2L44.6 40.6" />
      </g>
    </svg>
  );
}

export function Vaso({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M22 20c12-1.2 24-1.2 36 0l-4.6 47c-9 1.4-17.8 1.4-26.8 0L22 20Z" />
        <path d="M24.5 34c10 2.4 21 2.4 31 0" />
        <path d="M45 20l8-14 7 1.5" />
        <path d="M31 43l5-1 1 5-5 1zM42 50l5-.6.6 5-5 .6z" opacity=".7" />
        <path d="M34 59h.1M47 40h.1" strokeWidth={4.5} />
      </g>
    </svg>
  );
}

export function Hoja({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M9 50C8 28 24 10 51 9c1 25-16 42-42 41Z" />
        <path d="M9 50 37 22" />
        <path d="M24 35h9M18 41l1-9M30 29l1-8" opacity=".7" />
      </g>
    </svg>
  );
}

export function Chispas({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M6 30 16 25" />
        <path d="M8 15l11 3" />
        <path d="M19 4l3 10" />
      </g>
    </svg>
  );
}

/* Flecha curva dibujada a mano. La punta queda a la derecha. */
export function Flecha({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 90 50" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M5 8c10 26 38 36 74 30" />
        <path d="M68 28.5 80 37.5 67 46" />
      </g>
    </svg>
  );
}

/* Ají relleno: separador de franjas y acento de la marca */
export function Aji({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M7.5 31.5c7.5 2.6 19.5-1.4 24-14.5 1.5-4.4-.2-8-3.4-7.4-3.2.6-3.6 4.6-6.3 8.6-3.8 5.6-9.5 8-14 8.6-2.8.4-3.4 3.8-.3 4.7Z"
      />
      <path d="M28 9.8c.6-3 2.6-5 5.8-5.4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Comillas({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 70" className={className} aria-hidden>
      <path fill="currentColor" d="M22 6c5 1 6.5 6 5.2 12.5L22 43l-9.5-2 2.6-19.5C15.8 12 17 5 22 6Z" />
      <path fill="currentColor" d="M44 18c5.5-.8 8.5 3.5 8.6 10.5L56 52l-9.6 3-6.2-22.5C38.8 25.6 38.8 18.8 44 18Z" />
    </svg>
  );
}

export function Pin({ className, grosor }: Props) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...trazo(grosor)}>
        <path d="M40 72S19 49 19 31.5C19 19 28.5 9.5 40.5 9.8 52 10 61 19.5 60.5 31.5 60 49 40 72 40 72Z" />
        <circle cx="40" cy="31" r="8.5" />
      </g>
    </svg>
  );
}

/* Borde ondulado para la esquina de las tarjetas (en vez del dentado de la referencia) */
export function Onda({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 160" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M0 0h44c-10 10 12 18 2 30s14 18 2 32 12 18 0 32 10 18-4 30-16 36-44 36Z"
      />
    </svg>
  );
}

export const iconosMomento = { pocillo: Pocillo, olla: Olla, mazorca: Mazorca, vela: Vela };
