import tintoImg from "../assets/images/events/tinto-estrellas.png";
import meteorosImg from "../assets/images/events/noche-meteoros.svg";
import astrofotografiaImg from "../assets/images/events/astrofotografia.svg";

export const eventoDestacado = {
  titulo: "Tinto bajo las estrellas",
  descripcion:
    "Acompáñanos a la observación mientras charlamos sobre cuerpos celestes y nos tomamos un tintico.",
  hora: "4:00 p.m.",
  fecha: "Jueves 3 de Septiembre 2026",
  lugar: "Observatorio Astronómico ITM - Sede Fraternidad",
  imagen: tintoImg,
};

export const eventos = [
  {
    id: 1,
    titulo: "Tinto bajo las estrellas",
    descripcion:
      "Acompáñanos a la observación mientras charlamos sobre cuerpos celestes y nos tomamos un tintico.",
    hora: "4:00 p.m.",
    fecha: "Jueves 3 de Septiembre 2026",
    lugar: "Observatorio Astronómico ITM - Sede Fraternidad",
    imagen: tintoImg,
  },
  {
    id: 2,
    titulo: "Noche de meteoros",
    descripcion:
      "Observación abierta a la comunidad para disfrutar la lluvia de meteoros con telescopios del observatorio.",
    hora: "7:00 p.m.",
    fecha: "Viernes 18 de Septiembre 2026",
    lugar: "Observatorio Astronómico ITM - Sede Fraternidad",
    imagen: meteorosImg,
  },
  {
    id: 3,
    titulo: "Taller: Introducción a la astrofotografía",
    descripcion:
      "Aprende los conceptos básicos para capturar imágenes del cielo nocturno con equipos del semillero.",
    hora: "5:00 p.m.",
    fecha: "Sábado 26 de Septiembre 2026",
    lugar: "Observatorio Astronómico ITM - Sede Fraternidad",
    imagen: astrofotografiaImg,
  },
];
