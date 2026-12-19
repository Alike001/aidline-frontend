'use client';

import type { Verifier } from '@/lib/api';
import { fieldA11y } from '@/lib/formA11y';
import { shortAddress } from '@/lib/format';
import { isSelfVerification } from '@/lib/startCampaignForm';

import { FieldError } from './FieldError';

export function PeopleFieldset({
  beneficiary,
  onBeneficiaryChange,
  verifier,
  onVerifierChange,
  verifiers,
  errors,
  address,
}: {
  beneficiary: string;
  onBeneficiaryChange: (value: string) => void;
  verifier: string;
  onVerifierChange: (value: string) => void;
  verifiers: Verifier[];
  errors: Record<string, string>;
  address: string | null;
}) {
  const selfVerification = isSelfVerification(verifier, beneficiary, address);

  return (
    <fieldset className="space-y-5">
      <legend className="kicker mb-4">4. Who gets paid and who checks</legend>
      <div>
        <label className="label" htmlFor="beneficiary">
          Beneficiary wallet
        </label>
        <input
          id="beneficiary"
          className="field figure text-sm"
          {...fieldA11y('beneficiary', errors, 'beneficiary-hint')}
          value={beneficiary}
          onChange={(e) => onBeneficiaryChange(e.target.value)}
          placeholder="G..."
        />
        <p className="hint" id="beneficiary-hint">
          Receives each milestone payout. Often the local organisation doing the work.
        </p>
        <FieldError field="beneficiary" errors={errors} />
      </div>
      <div>
        <label className="label" htmlFor="verifier">
          Verifier
        </label>
        <select
          id="verifier"
          className="field"
          {...fieldA11y('verifier', errors, 'verifier-hint')}
          value={verifier}
          onChange={(e) => onVerifierChange(e.target.value)}
        >
          {verifiers.map((v) => (
            <option key={v.address} value={v.address}>
              {v.orgName
                ? `${v.orgName}${v.country ? `, ${v.country}` : ''}`
                : shortAddress(v.address, 6)}
            </option>
          ))}
        </select>
        <p className="hint" id="verifier-hint">
          An independent organisation that confirms each milestone before money moves.
        </p>
        {selfVerification && (
          <p role="status" className="hint text-danger">
            This verifier is also a party to the campaign, so donors may see it as checking its own
            work.
          </p>
        )}
        <FieldError field="verifier" errors={errors} />
      </div>
    </fieldset>
  );
}
