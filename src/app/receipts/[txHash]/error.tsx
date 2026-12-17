'use client';

import Link from 'next/link';
import { useEffect } from 'react';

import { Container } from '@/components/ui/Container';

export default function ReceiptError({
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
      <p className="kicker">Donation receipt</p>
      <h1 className="mt-3 text-[2.5rem]">This receipt could not be loaded</h1>
      <p className="mt-4">
        An unexpected error occurred while loading this donation receipt. Your funds are not
        affected. The transaction can still be viewed on the Stellar explorer.
      </p>
      {error.digest && (
        <p className="mt-6 text-sm text-ink-muted">
          Reference: <code className="figure text-ink">{error.digest}</code>
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-4">
        <button type="button" onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <Link href="/campaigns" className="btn">
          Browse campaigns
        </Link>
      </div>
    </Container>
  );
}
