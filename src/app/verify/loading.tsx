import { T } from '@/components/i18n/T';
import { Container } from '@/components/ui/Container';

export default function VerifyLoading() {
  return (
    <Container className="pt-12">
      <p className="kicker">
        <T k="verify.loading" />
      </p>
      <div className="mt-3 h-10 max-w-3xl animate-pulse bg-rule" />
      <div className="mt-5 h-6 max-w-2xl animate-pulse bg-rule" />
      <div className="mt-12 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="border border-rule p-6">
            <div className="h-4 w-32 animate-pulse bg-rule" />
            <div className="mt-3 h-7 max-w-xl animate-pulse bg-rule" />
            <div className="mt-3 h-4 max-w-md animate-pulse bg-rule" />
            <div className="mt-5 h-2 w-full animate-pulse bg-rule" />
          </div>
        ))}
      </div>
      <span className="sr-only" role="status">
        <T k="verify.loading" />
      </span>
    </Container>
  );
}
