import Encabezado from "@/components/secciones/Encabezado";
import Hero from "@/components/secciones/Hero";
import Franja from "@/components/secciones/Franja";
import Destacados from "@/components/secciones/Destacados";
import Carta from "@/components/secciones/Carta";
import Antojos from "@/components/secciones/Antojos";
import Reloj from "@/components/secciones/Reloj";
import Manifiesto from "@/components/secciones/Manifiesto";
import Lugar from "@/components/secciones/Lugar";
import Reglas from "@/components/secciones/Reglas";
import Visita from "@/components/secciones/Visita";
import Pie from "@/components/secciones/Pie";

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main>
        <Hero />
        <Franja />
        <Destacados />
        <Carta />
        <Franja reversa />
        <Antojos />
        <Reloj />
        <Manifiesto />
        <Franja />
        <Lugar />
        <Reglas />
        <Visita />
      </main>
      <Pie />
    </>
  );
}
