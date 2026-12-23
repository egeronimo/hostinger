// vitest.setup.ts
import { vi } from 'vitest';

// Mockea next/headers para simular el contexto de una petición
vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({
    get: vi.fn(),
    set: vi.fn(),
    delete: vi.fn(),
    getAll: vi.fn(() => []),
  })),
  headers: vi.fn(async () => new Headers()),
}));