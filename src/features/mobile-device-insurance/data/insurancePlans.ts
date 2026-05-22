import type { CoverageItemData, DeviceRangeOption } from "../types";

export const deviceRangeOptions: DeviceRangeOption[] = [
  {
    value: "baja",
    label: "Baja",
    description: "Equipos de entrada o uso esencial.",
  },
  {
    value: "media",
    label: "Media",
    description: "Celulares de uso diario, estudio o trabajo.",
  },
  {
    value: "alta",
    label: "Alta",
    description: "Equipos premium o de mayor valor.",
  },
];

export const includedCoverages: CoverageItemData[] = [
  {
    title: "Robo",
    description: "Apoyo para reponer tu equipo ante robo declarado.",
    tone: "included",
  },
  {
    title: "Daño accidental",
    description: "Protección ante golpes o eventos accidentales cubiertos.",
    tone: "included",
  },
  {
    title: "Pantalla rota",
    description: "Cobertura para uno de los daños más frecuentes del celular.",
    tone: "included",
  },
];

export const excludedCoverages: CoverageItemData[] = [
  {
    title: "Pérdida por descuido",
    description: "No aplica cuando el equipo se extravía sin evidencia de robo.",
    tone: "excluded",
  },
  {
    title: "Daño intencional",
    description: "No cubre daños provocados de manera voluntaria.",
    tone: "excluded",
  },
  {
    title: "Información falsa del equipo",
    description: "La marca, modelo y valor declarados deben ser verificables.",
    tone: "excluded",
  },
];

export const productHighlights = [
  "Contratación 100% digital desde eBisa +.",
  "Pago mensual por débito automático desde cuenta Banco BISA.",
  "Cobertura estimada de hasta 80% del valor declarado.",
];
