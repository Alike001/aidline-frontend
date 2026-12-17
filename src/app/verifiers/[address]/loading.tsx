import { Container } from '@/components/ui/Container';

export default function VerifierProfileLoading() {
  return (
    <Container className="pt-12" aria-busy="true">
      <div className="h-4 w-28 rounded-[2px] bg-paper-sunk" />

      <header className="mt-8 max-w-3xl">
        <div className="h-3.5 w-40 rounded-[2px] bg-paper-sunk" />
        <div className="mt-3 h-10 w-3/4 rounded-[2px] bg-paper-sunk" />
        <div className="mt-5 space-y-2 max-w-[40rem]">
          <div className="h-4 w-full rounded-[2px] bg-paper-sunk" />
          <div className="h-4 w-2/3 rounded-[2px] bg-paper-sunk" />
        </div>
        <div className="mt-5 h-3.5 w-56 rounded-[2px] bg-paper-sunk" />
      </header>

      <dl className="mt-10 grid grid-cols-2 border-y border-rule md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="py-5 pr-4">
            <div className="h-3 w-32 rounded-[2px] bg-paper-sunk" />
            <div className="mt-2 h-7 w-16 rounded-[2px] bg-paper-sunk" />
          </div>
        ))}
      </dl>

      <section className="mt-14">
        <div className="border-b border-rule pb-4">
          <div className="h-3 w-28 rounded-[2px] bg-paper-sunk" />
          <div className="mt-2 h-7 w-52 rounded-[2px] bg-paper-sunk" />
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col border-t-2 border-rule pt-4">
              <div className="aspect-[3/2] w-full rounded-[2px] bg-paper-sunk" />
              <div className="mt-4 h-3 w-28 rounded-[2px] bg-paper-sunk" />
              <div className="mt-2 h-6 w-3/4 rounded-[2px] bg-paper-sunk" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="border-b border-rule pb-4">
          <div className="h-3 w-24 rounded-[2px] bg-paper-sunk" />
          <div className="mt-2 h-7 w-44 rounded-[2px] bg-paper-sunk" />
        </div>
        <div className="mt-6 space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between border-b border-rule py-4">
              <div className="space-y-2">
                <div className="h-4 w-32 rounded-[2px] bg-paper-sunk" />
                <div className="h-3 w-48 rounded-[2px] bg-paper-sunk" />
              </div>
              <div className="h-4 w-20 rounded-[2px] bg-paper-sunk" />
            </div>
          ))}
        </div>
      </section>

      <span className="sr-only" role="status">
        Loading verifier profile
      </span>
    </Container>
  );
}
