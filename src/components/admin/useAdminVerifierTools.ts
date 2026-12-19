'use client';

import { useEffect, useState } from 'react';

import { useWallet } from '@/components/wallet/WalletProvider';
import { api, ApiError, type Verifier, type VerifierApplication } from '@/lib/api';
import { config } from '@/lib/config';
import { getAdminAddress } from '@/lib/stellar/balance';
import { VERIFIER_ADMIN_ERRORS } from '@/lib/stellar/errors';
import { aidline } from '@/lib/stellar/tx';
import { useTx } from '@/lib/useTx';

export type AdminAction = 'register' | 'remove' | 'reassign';

export function useAdminVerifierTools() {
  const { address, state: wallet, connect, sign } = useWallet();
  const { state: txState, run: runTx, busy, reset: resetTx } = useTx();
  const [applications, setApplications] = useState<VerifierApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [applicationsFailed, setApplicationsFailed] = useState(false);
  const [adminAddress, setAdminAddress] = useState<string | null>(null);
  const [adminLoading, setAdminLoading] = useState(true);
  const [activeAddress, setActiveAddress] = useState<string | null>(null);
  const [customAddress, setCustomAddress] = useState('');
  const [verifiers, setVerifiers] = useState<Verifier[] | null>(null);
  const [verifiersFailed, setVerifiersFailed] = useState(false);
  const [confirmingRemove, setConfirmingRemove] = useState<string | null>(null);
  const [reassignCampaignId, setReassignCampaignId] = useState('');
  const [reassignTo, setReassignTo] = useState('');
  const [lastAction, setLastAction] = useState<AdminAction>('register');

  useEffect(() => {
    let cancelled = false;
    getAdminAddress()
      .then((addr) => {
        if (!cancelled) setAdminAddress(addr);
      })
      .catch(() => {
        if (!cancelled) setAdminAddress(config.adminAddress.trim() || null);
      })
      .finally(() => {
        if (!cancelled) setAdminLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadVerifiers = async () => {
    try {
      const data = await api.verifiers();
      setVerifiers(data.items);
      setVerifiersFailed(false);
      return data.items;
    } catch {
      setVerifiersFailed(true);
      return null;
    }
  };

  useEffect(() => {
    let cancelled = false;
    api
      .verifiers()
      .then((data) => {
        if (!cancelled) setVerifiers(data.items);
      })
      .catch(() => {
        if (!cancelled) setVerifiersFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const retryApplications = async () => {
    setLoading(true);
    setApplicationsFailed(false);
    try {
      const data = await api.verifierApplications();
      setApplications(data.items ?? []);
      setApplicationsFailed(false);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        // A 404 indicates the endpoint is not available or empty; treat as empty queue.
        setApplications([]);
        setApplicationsFailed(false);
      } else {
        setApplicationsFailed(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    api
      .verifierApplications()
      .then((data) => {
        if (!cancelled) {
          setApplications(data.items ?? []);
          setApplicationsFailed(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          if (err instanceof ApiError && err.status === 404) {
            // A 404 indicates the endpoint is not available or empty; treat as empty queue.
            setApplications([]);
            setApplicationsFailed(false);
          } else {
            setApplicationsFailed(true);
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRegister = async (verifierAddr: string) => {
    if (!address) return;
    setActiveAddress(verifierAddr);
    setLastAction('register');
    resetTx();

    const result = await runTx(
      (onStatus) => aidline.addVerifier(address, verifierAddr, sign, onStatus),
      async () => {
        // Refresh verifier list after confirmation
        const items = await loadVerifiers();
        return Boolean(items?.some((v) => v.address === verifierAddr));
      },
    );

    if (result) {
      // Remove approved application from pending list
      setApplications((prev) => prev.filter((app) => app.address !== verifierAddr));
      setCustomAddress('');
    }
    setActiveAddress(null);
  };

  const handleRemove = async (verifierAddr: string) => {
    if (!address) return;
    setConfirmingRemove(null);
    setActiveAddress(verifierAddr);
    setLastAction('remove');
    resetTx();
    await runTx(
      (onStatus) => aidline.removeVerifier(address, verifierAddr, sign, onStatus),
      async () => {
        const items = await loadVerifiers();
        return Boolean(items && !items.some((v) => v.address === verifierAddr));
      },
      VERIFIER_ADMIN_ERRORS,
    );
    setActiveAddress(null);
  };

  const handleReassign = async () => {
    const campaignId = reassignCampaignId.trim();
    if (!address || !campaignId || !reassignTo) return;
    setLastAction('reassign');
    resetTx();
    const result = await runTx(
      (onStatus) => aidline.reassignVerifier(address, campaignId, reassignTo, sign, onStatus),
      async () => {
        const campaign = await api.campaign(campaignId);
        return campaign.verifier === reassignTo;
      },
      VERIFIER_ADMIN_ERRORS,
    );
    if (result) {
      setReassignCampaignId('');
      setReassignTo('');
    }
  };

  const successMessage = {
    register: 'Verifier registered on chain.',
    remove: 'Verifier removed on chain. Their open campaigns are frozen until reassigned.',
    reassign: 'Campaign reassigned on chain.',
  }[lastAction];

  // Determine admin authorization status: contract admin first, env fallback, or null if neither
  const isConnected = wallet.status === 'connected' && Boolean(address);
  const isAdmin =
    isConnected &&
    Boolean(adminAddress && address && address.toLowerCase() === adminAddress.toLowerCase());

  return {
    address,
    wallet,
    connect,
    txState,
    busy,
    applications,
    loading,
    applicationsFailed,
    adminAddress,
    adminLoading,
    activeAddress,
    customAddress,
    setCustomAddress,
    verifiers,
    verifiersFailed,
    confirmingRemove,
    setConfirmingRemove,
    reassignCampaignId,
    setReassignCampaignId,
    reassignTo,
    setReassignTo,
    lastAction,
    isConnected,
    isAdmin,
    retryApplications,
    handleRegister,
    handleRemove,
    handleReassign,
    successMessage,
  };
}
