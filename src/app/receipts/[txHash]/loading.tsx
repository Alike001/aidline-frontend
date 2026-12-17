import { Container } from '@/components/ui/Container';

export default function ReceiptLoading() {
  return (
    <Container className="pt-12" aria-busy="true">
      <div className="max-w-3xl">
        <p className="kicker">Donation receipt</p>
        <div className="mt-3 h-10 w-3/4 rounded-[2px] bg-paper-sunk" />

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-y border-rule py-5">
          <div>
            <div className="h-3 w-20 rounded-[2px] bg-paper-sunk" />
            <div className="mt-2 h-9 w-32 rounded-[2px] bg-paper-sunk" />
          </div>
          <div className="h-9 w-28 rounded-[2px] bg-paper-sunk" />
        </div>

        <dl className="mt-8 border-t border-rule text-sm">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="grid gap-1 border-b border-rule py-3 sm:grid-cols-[10rem_1fr]">
              <div className="h-4 w-24 rounded-[2px] bg-paper-sunk" />
              <div className="ml-auto h-4 w-40 rounded-[2px] bg-paper-sunk" />
            </div>
          ))}
        </dl>

        <div className="mt-8 h-4 w-2/3 rounded-[2px] bg-paper-sunk" />
      </div>

      <span className="sr-only" role="status">
        Loading donation receipt
      </span>
    </Container>
  );
}
