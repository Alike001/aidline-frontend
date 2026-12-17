'use client';

import Link from 'next/link';

import { T } from '@/components/i18n/T';
import { Container } from '@/components/ui/Container';

export default function VerifyError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="pt-20">
      <p className="kicker">
        <T k="verify.error.title" />
      </p>
      <h1 className="mt-3 text-[2.5rem]">
        <T k="verify.error.title" />
      </h1>
      <p className="mt-4">
        <T k="verify.error.body" />
      </p>
      {error.digest && (
        <p className="mt-4 text-sm text-ink-muted">
          Reference: <code className="figure text-ink">{error.digest}</code>
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          <T k="verify.error.retry" />
        </button>
        <Link href="/campaigns" className="btn btn-secondary">
          <T k="nav.campaigns" />
        </Link>
      </div>
    </Container>
  );
}
