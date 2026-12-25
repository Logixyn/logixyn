"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import {
  ESTIMATE_NOTE,
  ESTIMATOR_NAME,
  ESTIMATOR_PATH,
  FIELDS,
  SAMPLE_INPUTS,
  SAMPLE_LABEL,
  TIME_NOTE,
  UNBILLED_NOTE,
  ZERO_INPUTS,
  estimate,
  formatHours,
  formatInput,
  formatUsd,
  summaryText,
  toNumber,
  type Field,
  type FieldKey,
  type Inputs,
} from "@/lib/ops-leak-estimator";

type Entries = Record<FieldKey, string>;

const toEntries = (values: Inputs) =>
  Object.fromEntries(FIELDS.map((f) => [f.key, String(values[f.key])])) as Entries;

const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-pill border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent";

function FieldRow({
  field,
  entry,
  onChange,
  onBlur,
}: {
  field: Field;
  entry: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const id = useId();
  const value = toNumber(field, entry);
  const shown = formatInput(field, value);
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0 print:py-2">
      <div className="flex items-start justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold leading-snug text-ink">
          {field.label}
        </label>
        <div className="flex h-11 w-32 shrink-0 items-center rounded-lg border border-muted bg-surface px-3 text-sm text-muted focus-within:border-accent focus-within:ring-2 focus-within:ring-accent print:hidden">
          {field.unit === "usd" ? <span aria-hidden className="mr-1">$</span> : null}
          <input
            id={id}
            type="text"
            inputMode={field.unit === "count" ? "numeric" : "decimal"}
            autoComplete="off"
            value={entry}
            aria-describedby={`${id}-help`}
            onChange={(e) => {
              const next = e.target.value.replace(/[$,%\s]/g, "");
              if (/^\d*\.?\d*$/.test(next)) onChange(next);
            }}
            onBlur={onBlur}
            className="w-full min-w-0 bg-transparent text-right text-base tabular-nums text-ink outline-none"
          />
          {field.unit === "pct" ? <span aria-hidden className="ml-1">%</span> : null}
        </div>
        <span className="hidden text-sm font-semibold tabular-nums print:block">{shown}</span>
      </div>
      <p id={`${id}-help`} className="mt-1.5 text-sm leading-relaxed text-muted print:hidden">
        {field.help}
      </p>
      <input
        type="range"
        min={0}
        max={field.sliderMax}
        step={field.sliderStep}
        value={Math.min(value, field.sliderMax)}
        aria-label={`${field.label}, slider`}
        aria-valuetext={shown}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-11 w-full cursor-pointer accent-accent print:hidden"
      />
    </div>
  );
}

function Figure({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-heading text-3xl font-bold tabular-nums text-ink [overflow-wrap:anywhere]">{value}</dd>
      {detail ? <dd className="mt-1 text-sm tabular-nums text-muted [overflow-wrap:anywhere]">{detail}</dd> : null}
    </div>
  );
}

export default function OpsLeakEstimator() {
  const [entries, setEntries] = useState<Entries>(() => toEntries(SAMPLE_INPUTS));
  const [sample, setSample] = useState(true);
  const [status, setStatus] = useState("");
  const [announcement, setAnnouncement] = useState("");

  const inputs = Object.fromEntries(FIELDS.map((f) => [f.key, toNumber(f, entries[f.key])])) as Inputs;
  const r = estimate(inputs);
  const spoken = `Work that may be unbilled: ${formatUsd(r.unbilledMonthly)} per month. Time spent reconciling: ${formatHours(r.hoursMonthly)} per month.`;

  // Announce results once the visitor pauses, not on every keystroke.
  useEffect(() => {
    if (sample) return;
    const timer = setTimeout(() => setAnnouncement(spoken), 900);
    return () => clearTimeout(timer);
  }, [sample, spoken]);

  function load(values: Inputs, isSample: boolean) {
    setEntries(toEntries(values));
    setSample(isSample);
    setStatus("");
    setAnnouncement(isSample ? "Sample inputs restored." : "");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summaryText(inputs));
      setStatus("Summary copied.");
    } catch {
      setStatus("Copying is not available in this browser. Use Print or save as PDF instead.");
    }
  }

  return (
    <div className="estimator">
      <style>{`
        @media print {
          html, body { background: #fff !important; }
          body > *:not(main) { display: none !important; }
          .estimator, .estimator * { background: #fff !important; color: #111 !important; border-color: #bbb !important; }
        }
      `}</style>

      <div className="mb-6 hidden print:block">
        <p className="text-2xl font-bold">{ESTIMATOR_NAME}</p>
        <p className="text-sm">logixyn.com{ESTIMATOR_PATH}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <section aria-labelledby="estimator-inputs" className="rounded-card border border-line bg-surface-muted p-6 sm:p-7 print:p-4">
          <h2 id="estimator-inputs" className="text-xl font-bold">Your numbers</h2>
          <p className="mt-2 text-sm font-medium text-accent">{sample ? SAMPLE_LABEL : "Your entered values"}</p>
          <div className="mt-6 print:mt-3">
            {FIELDS.map((field) => (
              <FieldRow
                key={field.key}
                field={field}
                entry={entries[field.key]}
                onChange={(value) => {
                  setEntries((prev) => ({ ...prev, [field.key]: value }));
                  setSample(false);
                  setStatus("");
                }}
                onBlur={() => setEntries((prev) => ({ ...prev, [field.key]: String(toNumber(field, prev[field.key])) }))}
              />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-3 print:hidden">
            <button type="button" className={buttonClass} onClick={() => load(SAMPLE_INPUTS, true)}>Reset to sample</button>
            <button type="button" className={buttonClass} onClick={() => load(ZERO_INPUTS, false)}>Clear to zero</button>
          </div>
          <p className="mt-5 text-sm text-muted print:hidden">
            The calculation runs in your browser. The numbers you enter are not sent or stored.
          </p>
        </section>

        <div className="space-y-6 lg:sticky lg:top-24">
          <p className="rounded-card border border-accent/40 bg-accent-soft px-5 py-3 text-sm font-medium text-ink">
            {ESTIMATE_NOTE}.
          </p>

          <section aria-labelledby="estimator-unbilled" className="rounded-card border border-line bg-surface-muted p-6 sm:p-7 print:p-4">
            <h2 id="estimator-unbilled" className="text-xl font-bold">Work that may be unbilled</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <Figure label="Per month" value={formatUsd(r.unbilledMonthly)} />
              <Figure label="Per year" value={formatUsd(r.unbilledAnnual)} />
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted">{UNBILLED_NOTE}</p>
          </section>

          <section aria-labelledby="estimator-time" className="rounded-card border border-line bg-surface-muted p-6 sm:p-7 print:p-4">
            <h2 id="estimator-time" className="text-xl font-bold">Time spent reconciling</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <Figure label="Per month" value={formatHours(r.hoursMonthly)} detail={`${formatUsd(r.timeCostMonthly)} at your rate`} />
              <Figure label="Per year" value={formatHours(r.hoursAnnual)} detail={`${formatUsd(r.timeCostAnnual)} at your rate`} />
            </dl>
            {inputs.targetPct > 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">
                Hours you would like to free up: {formatHours(r.targetHoursMonthly)} per month, {formatHours(r.targetHoursAnnual)} per year.
              </p>
            ) : null}
            <p className="mt-5 text-sm leading-relaxed text-muted">{TIME_NOTE}</p>
          </section>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <button type="button" className={buttonClass} onClick={copy}>Copy summary</button>
            <button type="button" className={buttonClass} onClick={() => window.print()}>Print or save as PDF</button>
            <Link
              href="/contact?topic=unbilled-work"
              className="inline-flex min-h-11 items-center rounded-pill bg-accent px-6 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-accent-strong"
            >
              Discuss Your Project
            </Link>
          </div>
          <p role="status" className="text-sm text-muted print:hidden">{status}</p>
          <p aria-live="polite" className="sr-only">{announcement}</p>
        </div>
      </div>
    </div>
  );
}
