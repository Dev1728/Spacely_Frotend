/**
 * Formats a number as Indian currency (INR)
 * @param amount - The amount to format
 * @param options - Optional configuration for the formatter
 * @returns Formatted currency string
 */
export const formatCurrency = (
  amount: number,
  options: {
    maximumFractionDigits?: number;
    minimumFractionDigits?: number;
  } = {}
): string => {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: options.maximumFractionDigits ?? 2,
    minimumFractionDigits: options.minimumFractionDigits ?? 0,
  });

  return formatter.format(amount);
};