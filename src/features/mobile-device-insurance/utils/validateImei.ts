export function validateImei(imei: string): boolean {
  const normalizedImei = imei.trim();

  return /^\d{14,16}$/.test(normalizedImei);
}
