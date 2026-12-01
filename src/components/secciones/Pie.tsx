import { Mail, MapPin, MessageCircle } from "lucide-react";
import { contacto, enlaceReserva, horario, marca } from "@/datos/restaurante";
import { Contenedor } from "@/components/base/Piezas";
import { Chispas } from "@/components/base/Doodles";
import { enlacesNav } from "./Encabezado";

const titulo = "mb-4 font-mano text-[18px] font-semibold text-cafe/70";
const enlace = "font-display text-[24px] leading-tight transition-colors hover:text-cafe-2/70";

export default function Pie() {
  return (
    <footer className="pb-14 pt-12 md:pt-16">
      <Contenedor className="grid gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="relative inline-block font-display text-[46px] leading-none">
            {marca.nombre}
            <Chispas className="absolute -right-11 -top-6 size-11 text-lulo" />
          </p>
          <p className="mt-2 font-mano text-[22px] font-semibold">{horario.corto}</p>
          <p className="mt-8 text-[14px] font-medium">© 2026 {marca.nombre}. Restaurante conceptual · datos de ejemplo.</p>
          <p className="mt-2 text-[14px] font-bold">Diseño y desarrollo: DILNIC Studio</p>
        </div>

        <div className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-[auto_auto_auto]">
          <nav aria-label="Pie de página">
            <p className={titulo}>Explora</p>
            <ul className="grid gap-1.5">
              {enlacesNav.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className={enlace}>
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={titulo}>Síguenos</p>
            <ul className="grid gap-1.5">
              {contacto.redes.map((r) => (
                <li key={r.nombre}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className={enlace}>
                    {r.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <address className="col-span-2 not-italic sm:col-span-1">
            <p className={titulo}>Contacto</p>
            <ul className="grid gap-2.5">
              <li>
                <a href={contacto.mapa} target="_blank" rel="noopener noreferrer" className={`${enlace} flex gap-2.5`}>
                  <MapPin className="mt-1 shrink-0" size={18} strokeWidth={2.6} />
                  <span>
                    {contacto.direccion},
                    <br /> {contacto.barrio}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contacto.correo}`} className={`${enlace} flex items-center gap-2.5`}>
                  <Mail className="shrink-0" size={18} strokeWidth={2.6} />
                  {contacto.correo}
                </a>
              </li>
              <li>
                <a href={enlaceReserva} target="_blank" rel="noopener noreferrer" className={`${enlace} flex items-center gap-2.5`}>
                  <MessageCircle className="shrink-0" size={18} strokeWidth={2.6} />
                  {contacto.telefono}
                </a>
              </li>
            </ul>
          </address>
        </div>
      </Contenedor>
    </footer>
  );
}
