'use client';

import { Container } from '@/components/ui/Container';
import { PAUSED_REASON, useContractPaused } from '@/lib/useContractPaused';

export function PausedBanner() {
  const paused = useContractPaused();

  if (!paused) return null;

  return (
    <div role="alert" className="border-b border-rule bg-paper-sunk py-3 text-ink">
      <Container className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">Paused</span>
        <p className="text-ink-soft">{PAUSED_REASON}</p>
      </Container>
    </div>
  );
}
