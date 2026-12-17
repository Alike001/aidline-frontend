'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { Container } from '@/components/ui/Container';

export default function CampaignError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error(error);
    }
  }, [error]);

  return (
    <Container className="pt-20">
      <p className="kicker">Campaign</p>
      <h1 className="mt-3 text-[2.5rem]">This campaign could not be loaded</h1>
      <p className="mt-4">
        An unexpected error occurred while loading this campaign. Your funds are not affected.
      </p>
      {error.digest && (
        <p className="mt-6 text-sm text-ink-muted">
          Reference: <code className="figure text-ink">{error.digest}</code>
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <Link href="/campaigns" className="btn">
          All campaigns
        </Link>
      </div>
    </Container>
  );
}
