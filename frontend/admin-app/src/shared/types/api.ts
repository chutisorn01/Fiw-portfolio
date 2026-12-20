export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta: Record<string, unknown> | null;
}

export interface ApiErrorPayload {
  success: false;
  message: string;
  error: {
    code: string;
    details: unknown[];
  };
}

export class NormalizedApiError extends Error {
  readonly code: string;
  readonly status?: number;
  readonly details: unknown[];

  constructor(
    message: string,
    code = 'UNKNOWN_ERROR',
    status?: number,
    details: unknown[] = [],
  ) {
    super(message);
    this.name = 'NormalizedApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

