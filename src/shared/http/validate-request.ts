import type { NextRequest } from 'next/server';
import type { z } from 'zod';
import { rateLimit } from '@/infrastructure/redis/rate-limiter';
import { BadRequestError, ValidationError } from '@/shared/errors/application-error';

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

async function readJson(request: Request): Promise<unknown> {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new BadRequestError('Content-Type must be application/json.');
  }
  const reader = request.body?.getReader();
  if (!reader) throw new BadRequestError('A JSON body is required.');
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new BadRequestError('Request body is too large.');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new BadRequestError('Request body must contain valid JSON.');
  }
}

/** Proxy headers must be overwritten by the trusted deployment ingress. */
export function getClientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0].trim()
    || request.headers.get('x-real-ip')?.trim()
    || 'unknown';
}

export async function validateRequest<T>(request: NextRequest, schema: z.ZodType<T>, scope: string, max = 5): Promise<T> {
  await rateLimit(`${scope}:${getClientIp(request)}`, { windowMs: RATE_LIMIT_WINDOW_MS, max });
  const parsed = schema.safeParse(await readJson(request));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join('.');
      if (path) fields[path] = issue.message;
    }
    throw new ValidationError('Validation failed.', fields);
  }
  return parsed.data;
}
