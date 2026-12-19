'use client';

export function ManualVerifierRegistration({
  customAddress,
  onCustomAddressChange,
  busy,
  activeAddress,
  onRegister,
}: {
  customAddress: string;
  onCustomAddressChange: (value: string) => void;
  busy: boolean;
  activeAddress: string | null;
  onRegister: (address: string) => Promise<void>;
}) {
  return (
    <section className="border-t border-rule pt-8 max-w-xl">
      <h2 className="text-[1.5rem]">Manual Verifier Registration</h2>
      <p className="mt-2 text-sm text-ink-muted">
        Register a verifier directly by specifying their Stellar account address.
      </p>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (customAddress.trim()) {
            void onRegister(customAddress.trim());
          }
        }}
      >
        <div>
          <label className="label" htmlFor="verifier-address">
            Verifier Wallet Address
          </label>
          <input
            id="verifier-address"
            className="field font-mono"
            placeholder="G..."
            required
            pattern="^G[A-Z2-7]{55}$"
            value={customAddress}
            onChange={(e) => onCustomAddressChange(e.target.value)}
            disabled={busy}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={busy || !customAddress.trim()}>
          {busy && activeAddress === customAddress.trim()
            ? 'Registering...'
            : 'Register Verifier Address'}
        </button>
      </form>
    </section>
  );
}
