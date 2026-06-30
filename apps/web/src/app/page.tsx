import { apiFetch } from '@/lib/api';
import { HealthBadge } from '@/components/HealthBadge';

interface HealthResponse {
  status: string;
}

/**
 * Server component: fetches backend health at request time and renders it.
 * Demonstrates the server -> FastAPI data path with the typed `apiFetch` helper.
 */
export default async function HomePage() {
  let status = 'unreachable';
  try {
    const health = await apiFetch<HealthResponse>('/api/health', { noStore: true });
    status = health.status;
  } catch {
    // Backend not running locally — render a degraded state rather than a 500.
  }

  return (
    <main style={{ maxWidth: 640, margin: '4rem auto', fontFamily: 'system-ui' }}>
      <h1>nextjs-fastapi-template</h1>
      <p>Next.js App Router frontend talking to a FastAPI backend.</p>
      <HealthBadge status={status} />
    </main>
  );
}
