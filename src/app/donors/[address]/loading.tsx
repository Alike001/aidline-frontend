import { Container } from '@/components/ui/Container';

export default function DonorLoading() {
  return (
    <Container className="pt-12" aria-busy="true">
      <p className="kicker">Giving history</p>
      <div className="mt-3 h-8 w-64 rounded-[2px] bg-paper-sunk" />
      <div className="mt-2 h-4 w-40 rounded-[2px] bg-paper-sunk" />

      <dl className="mt-10 grid grid-cols-2 border-y border-rule md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="py-5 pr-4">
            <div className="h-3 w-28 rounded-[2px] bg-paper-sunk" />
            <div className="mt-2 h-7 w-24 rounded-[2px] bg-paper-sunk" />
          </div>
        ))}
      </dl>

      <section className="mt-12">
        <div className="h-7 w-40 rounded-[2px] bg-paper-sunk" />
        <ul className="mt-6 border-t border-rule">
          {[0, 1, 2].map((i) => (
            <li key={i} className="grid gap-2 border-b border-rule py-5 md:grid-cols-[1fr_auto]">
              <div className="space-y-2">
                <div className="h-3 w-48 rounded-[2px] bg-paper-sunk" />
                <div className="h-5 w-3/4 rounded-[2px] bg-paper-sunk" />
                <div className="h-3.5 w-1/2 rounded-[2px] bg-paper-sunk" />
              </div>
              <div className="space-y-2 md:text-right">
                <div className="ml-auto h-5 w-24 rounded-[2px] bg-paper-sunk" />
                <div className="ml-auto h-3 w-20 rounded-[2px] bg-paper-sunk" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <span className="sr-only" role="status">
        Loading giving history
      </span>
    </Container>
  );
}
