import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface StandardResponse<T> {
  success: true;
  message: string;
  data: T;
  meta: Record<string, unknown> | null;
}

interface PaginatedPayload<T> {
  items: T;
  meta?: Record<string, unknown> | null;
  message?: string;
}

function isPaginatedPayload<T>(value: unknown): value is PaginatedPayload<T> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'items' in value &&
    'meta' in value
  );
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, StandardResponse<T> | StreamableFile>
{
  intercept(
    _context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<StandardResponse<T> | StreamableFile> {
    return next.handle().pipe(
      map((payload) => {
        if (payload instanceof StreamableFile) {
          return payload;
        }

        if (isPaginatedPayload<T>(payload)) {
          return {
            success: true,
            message: payload.message ?? 'Request successful',
            data: payload.items,
            meta: payload.meta ?? null,
          };
        }

        return {
          success: true,
          message: 'Request successful',
          data: payload,
          meta: null,
        };
      }),
    );
  }
}

