interface HealthBadgeProps {
  status: string;
}

/** Tiny presentational component: green when the API reports `ok`, red otherwise. */
export function HealthBadge({ status }: HealthBadgeProps) {
  const ok = status === 'ok';
  return (
    <span
      role="status"
      style={{
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        borderRadius: 999,
        fontSize: 14,
        color: '#fff',
        background: ok ? '#16a34a' : '#dc2626',
      }}
    >
      API: {status}
    </span>
  );
}
