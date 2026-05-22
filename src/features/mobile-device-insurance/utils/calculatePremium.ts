export function calculatePremium(deviceValue: number): number {
  if (!Number.isFinite(deviceValue) || deviceValue <= 0) {
    return 0;
  }

  if (deviceValue <= 1500) {
    return 15;
  }

  if (deviceValue <= 4000) {
    return 35;
  }

  return 55;
}

export function calculateCoverageAmount(deviceValue: number): number {
  if (!Number.isFinite(deviceValue) || deviceValue <= 0) {
    return 0;
  }

  return Math.round(deviceValue * 0.8);
}

export function formatBolivianos(value: number): string {
  const normalizedValue = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;

  return `Bs ${normalizedValue.toLocaleString("es-BO")}`;
}
