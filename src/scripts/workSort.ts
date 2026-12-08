export function getWorkSortKey(date?: string, year?: string): number {
  const dateMatch = date?.match(/^(\d{4})-(\d{1,2})(?:-\d{1,2})?$/);
  if (dateMatch) {
    const month = Number(dateMatch[2]);
    if (month >= 1 && month <= 12) {
      return Number(dateMatch[1]) * 100 + month;
    }
  }

  const numericYear = Number(year);
  return Number.isInteger(numericYear) ? numericYear * 100 : 0;
}
