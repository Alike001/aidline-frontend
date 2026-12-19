import type { Decorator } from '@storybook/nextjs-vite';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { I18nProvider } from '@/components/i18n/I18nProvider';
import { WalletContext, type WalletContextValue } from '@/components/wallet/WalletProvider';
import { FiatContext, type FiatContextValue } from '@/lib/fiat';

const ADDRESS = 'GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN7';

const noop = () => {};
const fakeSign: WalletContextValue['sign'] = async () => {
  throw new Error('Wallet signing is unavailable in Storybook.');
};

function fakeWallet(connected: boolean): WalletContextValue {
  return {
    state: connected
      ? { status: 'connected', address: ADDRESS, walletName: 'Freighter' }
      : { status: 'disconnected' },
    address: connected ? ADDRESS : null,
    balance: connected ? 1250000000n : null,
    connect: async () => {},
    disconnect: async () => {},
    refreshBalance: noop,
    sign: fakeSign,
    error: null,
    clearError: noop,
    isWrongNetwork: false,
    networkPassphrase: null,
    checkNetwork: async () => {},
  };
}

const fakeFiat: FiatContextValue = {
  currency: 'USD',
  setCurrency: noop,
  rates: null,
  loading: false,
  error: false,
  formatFiat: () => null,
};

const fakeFetch: typeof fetch = async () =>
  new Response(JSON.stringify({ items: [] }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });

let savedFetch: typeof fetch | null = null;

function installFakeFetch() {
  if (typeof globalThis.fetch === 'undefined' || globalThis.fetch === fakeFetch) return;
  if (savedFetch === null) savedFetch = globalThis.fetch;
  globalThis.fetch = fakeFetch;
}

/** Runs the story at phone width so the header's responsive classes switch to the mobile layout. */
function MobileFrame({ theme, children }: { theme: 'light' | 'dark'; children: ReactNode }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [mount, setMount] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc) return;
    doc.open();
    doc.write('<!doctype html><html><head></head><body></body></html>');
    doc.close();
    for (const node of Array.from(
      document.head.querySelectorAll('style, link[rel="stylesheet"]'),
    )) {
      doc.head.appendChild(node.cloneNode(true));
    }
    doc.documentElement.dataset.theme = theme;
    doc.body.className = 'bg-paper text-ink';
    setMount(doc.body);
  }, [theme]);

  return (
    <iframe
      ref={frameRef}
      title="Mobile preview"
      className="block border border-rule"
      style={{ width: 375, height: 320 }}
    >
      {mount ? createPortal(children, mount) : null}
    </iframe>
  );
}

function LayoutFrame({
  connected,
  mobile,
  theme,
  children,
}: {
  connected: boolean;
  mobile: boolean;
  theme: 'light' | 'dark';
  children: ReactNode;
}) {
  useState(() => {
    installFakeFetch();
    return null;
  });

  useEffect(
    () => () => {
      if (savedFetch) {
        globalThis.fetch = savedFetch;
        savedFetch = null;
      }
    },
    [],
  );

  const content = (
    <I18nProvider>
      <FiatContext.Provider value={fakeFiat}>
        <WalletContext.Provider value={fakeWallet(connected)}>{children}</WalletContext.Provider>
      </FiatContext.Provider>
    </I18nProvider>
  );

  return mobile ? <MobileFrame theme={theme}>{content}</MobileFrame> : content;
}

/**
 * Storybook decorator for layout components. Fakes the wallet and fiat contexts, and
 * replaces fetch so API and contract reads never leave the browser.
 */
export const siteStoryDecorator: Decorator = (Story, context) => {
  const connected = Boolean(context.parameters.connectedWallet);
  const mobile = Boolean(context.parameters.mobileFrame);
  const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
  return (
    <LayoutFrame connected={connected} mobile={mobile} theme={theme}>
      <Story />
    </LayoutFrame>
  );
};
