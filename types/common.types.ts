export interface APIResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: {
    errors: [];
    properties: Record<string, unknown>;
  };
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
