import {
  Truck,
  Ship,
  ClipboardList,
  Brain,
  type LucideIcon,
} from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type SolutionItem = {
  title: string;
  problem: string;
  solution: string;
  result: string;
};

export type AgentItem = {
  deity: string;
  assignment: string;
  description: string;
};

export const services: ServiceItem[] = [
  {
    title: "Transporte de carga",
    description:
      "Movemos tu mercancía de forma eficiente, segura y puntual. Adaptamos cada envío según el tipo de carga, urgencia y destino.",
    icon: Truck,
  },
  {
    title: "Importaciones",
    description:
      "Te apoyamos en la coordinación de tus importaciones para que el proceso sea más claro, organizado y sin complicaciones innecesarias.",
    icon: Ship,
  },
  {
    title: "Seguimiento operativo",
    description:
      "Mantente informado en todo momento. Brindamos seguimiento constante para que sepas dónde está tu mercancía y en qué etapa se encuentra.",
    icon: ClipboardList,
  },
  {
    title: "Tecnología y automatización",
    description:
      "Preparamos procesos más ágiles mediante herramientas digitales que permiten mejorar la atención, organización y respuesta a cada solicitud.",
    icon: Brain,
  },
];

export const solutions: SolutionItem[] = [
  {
    title: "Cliente con envíos urgentes",
    problem:
      "Necesitaba mover mercancía rápidamente sin perder visibilidad del proceso.",
    solution:
      "Se estableció una operación clara con comunicación directa y seguimiento constante.",
    result:
      "Mayor confianza, tiempos más controlados y mejor organización en sus envíos.",
  },
  {
    title: "Cliente con procesos desordenados",
    problem:
      "Recibía solicitudes por distintos medios sin control ni seguimiento.",
    solution:
      "Se estructuró un flujo más claro para recibir, organizar y atender cada solicitud.",
    result:
      "Mejor control operativo y respuesta más rápida a sus clientes.",
  },
  {
    title: "Cliente con dudas constantes",
    problem:
      "Requería atención continua para resolver dudas sobre envíos e importaciones.",
    solution:
      "Se mejoró la comunicación y la claridad en cada etapa del proceso.",
    result:
      "Menos incertidumbre y mayor confianza en cada operación.",
  },
];

export const agents: AgentItem[] = [
  {
    deity: "Anubis",
    assignment: "Asistente de atención",
    description:
      "Recibe solicitudes iniciales, responde dudas frecuentes y canaliza cada cliente al área correcta.",
  },
  {
    deity: "Atenea",
    assignment: "Supervisora operativa",
    description:
      "Organiza la información, establece prioridades y mantiene claridad en cada proceso logístico.",
  },
  {
    deity: "Horus",
    assignment: "Agente de seguimiento",
    description:
      "Monitorea el estado de cada envío y permite tener visibilidad constante de la operación.",
  },
  {
    deity: "Hermes",
    assignment: "Coordinador de comunicación",
    description:
      "Facilita la comunicación entre cliente y operación, asegurando que la información fluya correctamente.",
  },
  {
    deity: "Thot",
    assignment: "Analista documental",
    description:
      "Apoya en la organización de datos, registros y procesos administrativos relacionados con cada servicio.",
  },
  {
    deity: "Apolo",
    assignment: "Supervisor comercial",
    description:
      "Identifica oportunidades, organiza solicitudes y mejora la atención a prospectos.",
  },
];