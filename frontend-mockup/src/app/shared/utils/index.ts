// Shared utils — Add global utility functions here

/**
 * Format a date string to a readable format.
 */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    year: 'numeric', month: 'short', day: '2-digit'
  });
}

/**
 * Truncate a string to a max length with ellipsis.
 */
export function truncate(str: string, maxLength = 50): string {
  return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
}
