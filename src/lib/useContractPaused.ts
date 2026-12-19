'use client';

import { useSyncExternalStore } from 'react';

import { config } from '@/lib/config';
import { isContractPaused } from '@/lib/stellar/balance';

export const PAUSED_REASON = 'Giving is temporarily stopped while the contract is paused.';

const REFRESH_MS = 120_000;

type Listener = () => void;

let paused = false;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<Listener>();

function setPaused(next: boolean) {
  if (next === paused) return;
  paused = next;
  listeners.forEach((listener) => listener());
}

async function check() {
  if (!config.contractId) return;
  const result = await isContractPaused().catch(() => null);
  if (result !== null) setPaused(result);
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  if (!timer) {
    void check();
    timer = setInterval(() => void check(), REFRESH_MS);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
      paused = false;
    }
  };
}

function getSnapshot() {
  return paused;
}

function getServerSnapshot() {
  return false;
}

/** Returns whether the contract is paused, shared across every panel on the page. */
export function useContractPaused(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
