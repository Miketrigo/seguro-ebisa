export function validatePurchaseDate(date?: string): boolean {
  const normalizedDate = date?.trim();

  if (!normalizedDate) {
    return true;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalizedDate)) {
    return false;
  }

  const [year, month, day] = normalizedDate.split("-").map(Number);
  const purchaseDate = new Date(year, month - 1, day);

  if (
    purchaseDate.getFullYear() !== year ||
    purchaseDate.getMonth() !== month - 1 ||
    purchaseDate.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return purchaseDate.getTime() <= todayDate.getTime();
}
