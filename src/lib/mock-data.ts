import heroImg from "@/assets/hero-offroad.jpg";
import catClases from "@/assets/cat-clases.jpg";
import catMotos from "@/assets/cat-motos.jpg";
import catRenta from "@/assets/cat-renta.jpg";
import moto1 from "@/assets/moto-1.jpg";
import moto2 from "@/assets/moto-2.jpg";
import moto3 from "@/assets/moto-3.jpg";
import moto4 from "@/assets/moto-4.jpg";
import exp1 from "@/assets/exp-1.jpg";
import exp2 from "@/assets/exp-2.jpg";

export const images = {
  hero: heroImg,
  catClases,
  catMotos,
  catRenta,
  moto1,
  moto2,
  moto3,
  moto4,
  exp1,
  exp2,
};

export type Nivel = "Inicial" | "Intermedio" | "Avanzado" | "Todos los niveles";
export type Modalidad = "Individual" | "Grupal" | "Personalizada";

export interface Clase {
  slug: string;
  nombre: string;
  imagen: string;
  nivel: Nivel;
  duracion: string;
  modalidad: Modalidad;
  precio: number;
  cupos: number;
  resumen: string;
  descripcion: string;
  incluye: string[];
  debeLlevar: string[];
  recomendaciones: string[];
  instructor: string;
}

export const clases: Clase[] = [
  {
    slug: "primera-clase-offroad",
    nombre: "Primera clase off-road",
    imagen: images.moto1,
    nivel: "Inicial",
    duracion: "2 horas",
    modalidad: "Grupal",
    precio: 220,
    cupos: 6,
    resumen: "Tu primer contacto con el mundo off-road. Postura, frenado, control y confianza.",
    descripcion:
      "Una experiencia diseñada para quienes recién se acercan al motociclismo off-road. Trabajamos fundamentos técnicos, seguridad y equilibrio en terreno controlado.",
    incluye: ["Motocicleta", "Casco y equipamiento", "Instructor certificado (demo)", "Refrigerio"],
    debeLlevar: ["Ropa cómoda", "Zapatillas cerradas", "Botella de agua", "Ganas de aprender"],
    recomendaciones: ["Descansar bien la noche previa", "Llegar 15 min antes", "Evitar comer pesado"],
    instructor: "Instructor MotoSchool",
  },
  {
    slug: "entrenamiento-offroad",
    nombre: "Entrenamiento Off-Road",
    imagen: images.moto3,
    nivel: "Intermedio",
    duracion: "3 horas",
    modalidad: "Grupal",
    precio: 340,
    cupos: 5,
    resumen: "Técnica intermedia: curvas, saltos suaves y lectura de terreno.",
    descripcion:
      "Elevamos la técnica off-road. Trabajamos posición de ataque, frenadas en pendiente, curvas técnicas y lectura del terreno.",
    incluye: ["Motocicleta enduro", "Equipamiento completo", "Video-análisis demo"],
    debeLlevar: ["Botas o zapatillas resistentes", "Ropa manga larga", "Hidratación"],
    recomendaciones: ["Traer guantes propios si tienes", "Buena condición física"],
    instructor: "Instructor MotoSchool",
  },
  {
    slug: "clase-personalizada",
    nombre: "Clase personalizada 1-a-1",
    imagen: images.exp1,
    nivel: "Todos los niveles",
    duracion: "2 horas",
    modalidad: "Personalizada",
    precio: 480,
    cupos: 1,
    resumen: "Atención 100% dedicada al alumno. Plan adaptado a tu objetivo.",
    descripcion:
      "Un instructor exclusivo para ti. Evaluación inicial, plan a medida y feedback continuo para acelerar tu progreso.",
    incluye: ["Instructor dedicado (demo)", "Motocicleta", "Equipamiento", "Reporte de progreso"],
    debeLlevar: ["Ropa técnica", "Botella de agua"],
    recomendaciones: ["Definir tu objetivo antes de la clase"],
    instructor: "Instructor MotoSchool",
  },
  {
    slug: "experiencia-grupal",
    nombre: "Experiencia grupal",
    imagen: images.moto4,
    nivel: "Todos los niveles",
    duracion: "4 horas",
    modalidad: "Grupal",
    precio: 380,
    cupos: 8,
    resumen: "Vive la comunidad off-road. Práctica guiada + ruta corta.",
    descripcion:
      "Diseñada para grupos que quieren compartir la experiencia. Práctica técnica seguida de una mini-ruta guiada.",
    incluye: ["Motocicleta", "Equipamiento", "Guía", "Foto/video demo"],
    debeLlevar: ["Ropa off-road", "Bloqueador", "Snacks"],
    recomendaciones: ["Buena actitud grupal", "Nivel mínimo: haber tomado 1 clase inicial"],
    instructor: "Instructor MotoSchool",
  },
  {
    slug: "jovenes-motoschool",
    nombre: "MotoSchool Jóvenes",
    imagen: images.exp1,
    nivel: "Inicial",
    duracion: "1.5 horas",
    modalidad: "Grupal",
    precio: 260,
    cupos: 6,
    resumen: "Programa introductorio para jóvenes con enfoque en seguridad.",
    descripcion:
      "Programa demostrativo diseñado para jóvenes: fundamentos, disciplina y respeto por la moto.",
    incluye: ["Moto pequeña", "Equipamiento junior", "Instructor (demo)"],
    debeLlevar: ["Ropa cómoda", "Zapatilla cerrada"],
    recomendaciones: ["Acompañado de un tutor"],
    instructor: "Instructor MotoSchool",
  },
  {
    slug: "avanzado-enduro",
    nombre: "Avanzado Enduro",
    imagen: images.moto2,
    nivel: "Avanzado",
    duracion: "4 horas",
    modalidad: "Grupal",
    precio: 520,
    cupos: 4,
    resumen: "Técnica avanzada, terrenos exigentes y trabajo de línea.",
    descripcion:
      "Para riders con experiencia. Terreno técnico, obstáculos, líneas de trazada y control avanzado.",
    incluye: ["Moto enduro", "Equipamiento premium", "Análisis técnico"],
    debeLlevar: ["Equipo propio si lo tienes", "Hidratación"],
    recomendaciones: ["Nivel comprobado", "Buena preparación física"],
    instructor: "Instructor MotoSchool",
  },
];

export interface Moto {
  slug: string;
  nombre: string;
  marca: string;
  modelo: string;
  anio: number;
  cilindrada: string;
  tipo: string;
  imagen: string;
  precio: number;
  precioRenta?: number;
  modalidad: "venta" | "renta" | "ambos";
  estado: "Disponible" | "Reservada" | "Vendida";
  descripcion: string;
  peso: string;
  altura: string;
  motor: string;
  transmision: string;
}

export const motos: Moto[] = [
  {
    slug: "enduro-pro-450",
    nombre: "Enduro Pro 450",
    marca: "MotoSchool",
    modelo: "EP450",
    anio: 2024,
    cilindrada: "450cc",
    tipo: "Enduro",
    imagen: images.catMotos,
    precio: 24900,
    precioRenta: 320,
    modalidad: "ambos",
    estado: "Disponible",
    descripcion: "Moto enduro versátil, ideal para terrenos técnicos y aventuras largas.",
    peso: "112 kg",
    altura: "950 mm",
    motor: "Monocilíndrico 4T",
    transmision: "6 velocidades",
  },
  {
    slug: "trail-adventure-250",
    nombre: "Trail Adventure 250",
    marca: "MotoSchool",
    modelo: "TA250",
    anio: 2024,
    cilindrada: "250cc",
    tipo: "Adventure",
    imagen: images.moto2,
    precio: 15900,
    precioRenta: 220,
    modalidad: "ambos",
    estado: "Disponible",
    descripcion: "Perfecta para iniciarse en aventuras off-road de largo aliento.",
    peso: "138 kg",
    altura: "870 mm",
    motor: "Monocilíndrico 4T",
    transmision: "5 velocidades",
  },
  {
    slug: "cross-x-125",
    nombre: "Cross X-125",
    marca: "MotoSchool",
    modelo: "CX125",
    anio: 2024,
    cilindrada: "125cc",
    tipo: "Motocross",
    imagen: images.moto3,
    precio: 8900,
    precioRenta: 160,
    modalidad: "ambos",
    estado: "Disponible",
    descripcion: "Ligera y ágil, ideal para pistas y primeros saltos.",
    peso: "82 kg",
    altura: "780 mm",
    motor: "Monocilíndrico 2T",
    transmision: "5 velocidades",
  },
  {
    slug: "desert-r-500",
    nombre: "Desert R-500",
    marca: "MotoSchool",
    modelo: "DR500",
    anio: 2024,
    cilindrada: "500cc",
    tipo: "Rally",
    imagen: images.moto1,
    precio: 32900,
    modalidad: "venta",
    estado: "Disponible",
    descripcion: "Nacida para el desierto. Tanque extendido y suspensión de alto recorrido.",
    peso: "145 kg",
    altura: "960 mm",
    motor: "Monocilíndrico 4T",
    transmision: "6 velocidades",
  },
  {
    slug: "trail-lite-200",
    nombre: "Trail Lite 200",
    marca: "MotoSchool",
    modelo: "TL200",
    anio: 2023,
    cilindrada: "200cc",
    tipo: "Trail",
    imagen: images.moto4,
    precio: 11900,
    precioRenta: 180,
    modalidad: "renta",
    estado: "Disponible",
    descripcion: "Ligera y accesible, perfecta para rentas de fin de semana.",
    peso: "125 kg",
    altura: "830 mm",
    motor: "Monocilíndrico 4T",
    transmision: "5 velocidades",
  },
  {
    slug: "enduro-x2",
    nombre: "Enduro X2",
    marca: "MotoSchool",
    modelo: "EX2",
    anio: 2024,
    cilindrada: "350cc",
    tipo: "Enduro",
    imagen: images.moto2,
    precio: 19900,
    precioRenta: 260,
    modalidad: "ambos",
    estado: "Reservada",
    descripcion: "Balance perfecto entre potencia y control para riders intermedios.",
    peso: "108 kg",
    altura: "925 mm",
    motor: "Monocilíndrico 4T",
    transmision: "6 velocidades",
  },
];

export interface Experiencia {
  id: string;
  nombre: string;
  imagen: string;
  fecha: string;
  lugar: string;
  cupos: number;
  nivel: Nivel;
  descripcion: string;
}

export const experiencias: Experiencia[] = [
  {
    id: "exp-1",
    nombre: "Ruta guiada — Costa Sur",
    imagen: images.exp2,
    fecha: "Sáb 15 Ago",
    lugar: "Costa sur — punto demo",
    cupos: 8,
    nivel: "Intermedio",
    descripcion: "Ruta demostrativa por caminos costeros con paradas técnicas.",
  },
  {
    id: "exp-2",
    nombre: "Clínica de saltos",
    imagen: images.moto3,
    fecha: "Dom 24 Ago",
    lugar: "Pista MotoSchool (demo)",
    cupos: 6,
    nivel: "Avanzado",
    descripcion: "Clínica especializada en técnica de saltos progresivos.",
  },
  {
    id: "exp-3",
    nombre: "Experiencia empresarial",
    imagen: images.exp1,
    fecha: "A coordinar",
    lugar: "A definir",
    cupos: 20,
    nivel: "Todos los niveles",
    descripcion: "Actividad grupal corporativa demo. Team building sobre dos ruedas.",
  },
  {
    id: "exp-4",
    nombre: "Ruta Andes (demo)",
    imagen: images.exp2,
    fecha: "Sep 2026",
    lugar: "Andes — demo",
    cupos: 10,
    nivel: "Avanzado",
    descripcion: "Aventura demo de varios días por caminos de montaña.",
  },
  {
    id: "exp-5",
    nombre: "Kids Camp",
    imagen: images.exp1,
    fecha: "Sáb 22 Ago",
    lugar: "Pista MotoSchool (demo)",
    cupos: 12,
    nivel: "Inicial",
    descripcion: "Campamento demostrativo para jóvenes riders.",
  },
  {
    id: "exp-6",
    nombre: "Night Ride (demo)",
    imagen: images.moto1,
    fecha: "Vie 5 Sep",
    lugar: "Circuito iluminado (demo)",
    cupos: 8,
    nivel: "Intermedio",
    descripcion: "Experiencia nocturna con iluminación técnica.",
  },
];

export interface Testimonio {
  nombre: string;
  inicial: string;
  clase: string;
  rating: number;
  comentario: string;
}

export const testimonios: Testimonio[] = [
  {
    nombre: "Rider Demo A.",
    inicial: "R",
    clase: "Primera clase off-road",
    rating: 5,
    comentario: "Salí con muchísima más confianza. El instructor guía paso a paso. (Testimonio demo editable)",
  },
  {
    nombre: "Rider Demo M.",
    inicial: "M",
    clase: "Entrenamiento Off-Road",
    rating: 5,
    comentario: "La técnica que aprendí me sirvió inmediatamente en ruta. (Testimonio demo)",
  },
  {
    nombre: "Rider Demo J.",
    inicial: "J",
    clase: "Clase personalizada",
    rating: 5,
    comentario: "Atención dedicada, plan claro, avance real. (Testimonio demo)",
  },
  {
    nombre: "Rider Demo S.",
    inicial: "S",
    clase: "Avanzado Enduro",
    rating: 5,
    comentario: "Nivel técnico alto y muy seguro. Volveré. (Testimonio demo)",
  },
];

export interface Reserva {
  codigo: string;
  cliente: string;
  clase: string;
  fecha: string;
  horario: string;
  participantes: number;
  estado: "Pendiente" | "Confirmada" | "Reprogramada" | "Completada" | "Cancelada";
  pago: "Pendiente" | "Adelanto" | "Pagado";
  monto: number;
}

export const reservas: Reserva[] = [
  { codigo: "MS-1042", cliente: "Ana Torres", clase: "Primera clase off-road", fecha: "12 Ago", horario: "8:00 am", participantes: 1, estado: "Confirmada", pago: "Adelanto", monto: 220 },
  { codigo: "MS-1043", cliente: "Luis Palacios", clase: "Entrenamiento Off-Road", fecha: "12 Ago", horario: "10:00 am", participantes: 2, estado: "Pendiente", pago: "Pendiente", monto: 680 },
  { codigo: "MS-1044", cliente: "María Ruiz", clase: "Clase personalizada", fecha: "13 Ago", horario: "3:00 pm", participantes: 1, estado: "Confirmada", pago: "Pagado", monto: 480 },
  { codigo: "MS-1045", cliente: "Carlos Vega", clase: "Avanzado Enduro", fecha: "14 Ago", horario: "8:00 am", participantes: 1, estado: "Reprogramada", pago: "Adelanto", monto: 520 },
  { codigo: "MS-1046", cliente: "Pedro Ríos", clase: "Experiencia grupal", fecha: "15 Ago", horario: "10:00 am", participantes: 4, estado: "Confirmada", pago: "Pagado", monto: 1520 },
  { codigo: "MS-1047", cliente: "Sofía Meza", clase: "MotoSchool Jóvenes", fecha: "16 Ago", horario: "12:00 pm", participantes: 1, estado: "Completada", pago: "Pagado", monto: 260 },
  { codigo: "MS-1048", cliente: "Diego Cárdenas", clase: "Primera clase off-road", fecha: "17 Ago", horario: "5:00 pm", participantes: 2, estado: "Cancelada", pago: "Pendiente", monto: 440 },
];

export interface Cliente {
  id: string;
  nombre: string;
  correo: string;
  celular: string;
  clases: number;
  nivel: Nivel;
  ultimaReserva: string;
  estado: "Activo" | "Inactivo";
}

export const clientes: Cliente[] = [
  { id: "c-01", nombre: "Ana Torres", correo: "ana@demo.pe", celular: "+51 987 000 001", clases: 4, nivel: "Intermedio", ultimaReserva: "12 Ago", estado: "Activo" },
  { id: "c-02", nombre: "Luis Palacios", correo: "luis@demo.pe", celular: "+51 987 000 002", clases: 7, nivel: "Avanzado", ultimaReserva: "12 Ago", estado: "Activo" },
  { id: "c-03", nombre: "María Ruiz", correo: "maria@demo.pe", celular: "+51 987 000 003", clases: 2, nivel: "Inicial", ultimaReserva: "13 Ago", estado: "Activo" },
  { id: "c-04", nombre: "Carlos Vega", correo: "carlos@demo.pe", celular: "+51 987 000 004", clases: 10, nivel: "Avanzado", ultimaReserva: "14 Ago", estado: "Activo" },
  { id: "c-05", nombre: "Sofía Meza", correo: "sofia@demo.pe", celular: "+51 987 000 005", clases: 1, nivel: "Inicial", ultimaReserva: "16 Ago", estado: "Inactivo" },
];

export const horariosDisponibles = ["8:00 am", "10:00 am", "12:00 pm", "3:00 pm", "5:00 pm"];

export const estadisticasAdmin = {
  reservasHoy: 8,
  proximasClases: 14,
  ingresosDemo: 12480,
  alumnosActivos: 62,
  motosDisponibles: 12,
  motosRentadas: 5,
  solicitudes: 4,
};

export const reservasPorMes = [
  { mes: "Mar", reservas: 32 },
  { mes: "Abr", reservas: 41 },
  { mes: "May", reservas: 55 },
  { mes: "Jun", reservas: 62 },
  { mes: "Jul", reservas: 74 },
  { mes: "Ago", reservas: 88 },
];
