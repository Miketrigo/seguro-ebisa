export function maskImei(imei: string): string {
  const normalizedImei = imei.trim();

  if (normalizedImei.length <= 4) {
    return normalizedImei;
  }

  const visibleDigits = normalizedImei.slice(-4);
  const maskedDigits = "*".repeat(normalizedImei.length - visibleDigits.length);

  return `${maskedDigits}${visibleDigits}`;
}
