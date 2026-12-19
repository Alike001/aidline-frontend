'use client';

import { config } from '@/lib/config';
import { fieldA11y } from '@/lib/formA11y';
import { formatAmount } from '@/lib/format';

import { FieldError } from './FieldError';

export function MilestonesFieldset({
  milestones,
  milestoneDueDates,
  errors,
  minDate,
  deadline,
  goal,
  onMilestoneChange,
  onDueDateChange,
  onRemoveMilestone,
  onAddMilestone,
  onDeadlineChange,
}: {
  milestones: string[];
  milestoneDueDates: string[];
  errors: Record<string, string>;
  minDate: string;
  deadline: string;
  goal: bigint | null;
  onMilestoneChange: (index: number, value: string) => void;
  onDueDateChange: (index: number, value: string) => void;
  onRemoveMilestone: (index: number) => void;
  onAddMilestone: () => void;
  onDeadlineChange: (value: string) => void;
}) {
  return (
    <fieldset className="space-y-5">
      <legend className="kicker mb-4">3. Milestones and money</legend>
      <ol className="space-y-3">
        {milestones.map((m, i) => (
          <li key={i}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="figure w-6 text-sm text-ink-muted">{i + 1}</span>
              <div className="flex min-w-[10rem] flex-1">
                <input
                  id={`milestone-${i}`}
                  aria-label={`Milestone ${i + 1} amount`}
                  inputMode="decimal"
                  className="field figure rounded-r-none"
                  {...fieldA11y(`m${i}`, errors)}
                  value={m}
                  placeholder="0"
                  onChange={(e) => onMilestoneChange(i, e.target.value)}
                />
                <span className="figure flex items-center border border-l-0 border-rule bg-paper-sunk px-3 text-ink-muted">
                  {config.tokenSymbol}
                </span>
              </div>
              <input
                id={`milestone-due-${i}`}
                type="date"
                aria-label={`Milestone ${i + 1} due date (optional)`}
                className="field figure w-auto"
                {...fieldA11y(`md${i}`, errors)}
                value={milestoneDueDates[i] ?? ''}
                min={minDate}
                max={deadline || undefined}
                onChange={(e) => onDueDateChange(i, e.target.value)}
              />
              {milestones.length > 1 && (
                <button type="button" className="link text-sm" onClick={() => onRemoveMilestone(i)}>
                  Remove
                </button>
              )}
            </div>
            {errors[`m${i}`] && (
              <p id={`m${i}-error`} className="mt-1.5 pl-9 text-[0.8125rem] text-danger">
                {errors[`m${i}`]}
              </p>
            )}
            {errors[`md${i}`] && (
              <p id={`md${i}-error`} className="mt-1.5 pl-9 text-[0.8125rem] text-danger">
                {errors[`md${i}`]}
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between border-t border-rule pt-4">
        {milestones.length < 20 ? (
          <button type="button" className="link text-sm" onClick={onAddMilestone}>
            Add a milestone
          </button>
        ) : (
          <span />
        )}
        <p className="text-sm">
          Goal{' '}
          <span className="figure ml-2 text-ink">{goal !== null ? formatAmount(goal) : '...'}</span>
        </p>
      </div>
      <div>
        <label className="label" htmlFor="deadline">
          Deadline
        </label>
        <input
          id="deadline"
          type="date"
          className="field figure"
          {...fieldA11y('deadline', errors, 'deadline-hint')}
          value={deadline}
          min={minDate}
          onChange={(e) => onDeadlineChange(e.target.value)}
        />
        <p className="hint" id="deadline-hint">
          If milestones are not all verified by then, donors can reclaim unreleased funds.
        </p>
        <FieldError field="deadline" errors={errors} />
      </div>
    </fieldset>
  );
}
