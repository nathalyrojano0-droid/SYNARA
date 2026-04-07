/**
 * Shared models — interfaces available across all modules.
 * Add global types here (e.g. ApiResponse, PaginatedResult).
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
