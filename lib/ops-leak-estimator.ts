/**
 * Unbilled Work and Admin Time Estimator.
 *
 * Every result comes only from the visitor's own numbers. Work that may be
 * unbilled (money) and staff time (capacity) are kept apart and never added
 * together, because freed staff time is not the same as cash.
 */

export const ESTIMATOR_PATH = "/tools/ops-leak-estimator";
export const ESTIMATOR_NAME = "Unbilled Work and Admin Time Estimator";

export const ESTIMATE_NOTE = "Illustrative estimate based on your inputs, not a guaranteed outcome";
export const UNBILLED_NOTE =
  "The unbilled share is your own guess. A gap may be a timing or record issue, not lost revenue.";
export const TIME_NOTE =
  "Staff time is capacity. It becomes a cash saving only if actual spending changes.";
export const SAMPLE_LABEL = "Sample inputs. Replace with your own numbers.";

export type FieldKey =
  | "workOrders"
  | "ticketUsd"
  | "unbilledPct"
  | "weeklyHours"
  | "hourlyRateUsd"
  | "targetPct";

export type Inputs = Record<FieldKey, number>;

export type Field = {
  key: FieldKey;
  label: string;
  help: string;
  unit: "count" | "usd" | "pct" | "hours";
  max: number;
  sliderMax: number;
  sliderStep: number;
};

export const FIELDS: readonly Field[] = [
  {
    key: "workOrders",
    label: "Completed jobs per month",
    help: "Completed jobs or work orders in a typical month, from your own records.",
    unit: "count",
    max: 100_000,
    sliderMax: 1_000,
    sliderStep: 1,
  },
  {
    key: "ticketUsd",
    label: "Average invoice (USD)",
    help: "Average amount billed per completed job.",
    unit: "usd",
    max: 1_000_000,
    sliderMax: 5_000,
    sliderStep: 10,
  },
  {
    key: "unbilledPct",
    label: "Share of jobs you think go unbilled (%)",
    help: "Your own guess. A gap may be a timing or record issue, not lost revenue.",
    unit: "pct",
    max: 100,
    sliderMax: 100,
    sliderStep: 0.5,
  },
  {
    key: "weeklyHours",
    label: "Hours per week spent reconciling",
    help: "Time your team spends matching jobs, invoices and follow-ups by hand.",
    unit: "hours",
    max: 10_000,
    sliderMax: 80,
    sliderStep: 0.5,
  },
  {
    key: "hourlyRateUsd",
    label: "Staff cost per hour (USD)",
    help: "Average hourly cost of the people doing that work.",
    unit: "usd",
    max: 10_000,
    sliderMax: 150,
    sliderStep: 1,
  },
  {
    key: "targetPct",
    label: "Share of those hours you would like to free up (%)",
    help: "Optional, and your own assumption. Leave it at 0 to see current hours only.",
    unit: "pct",
    max: 100,
    sliderMax: 100,
    sliderStep: 1,
  },
];

/** Round numbers for a worked example only; labelled as samples on the page. */
export const SAMPLE_INPUTS: Inputs = {
  workOrders: 120,
  ticketUsd: 350,
  unbilledPct: 5,
  weeklyHours: 6,
  hourlyRateUsd: 30,
  targetPct: 0,
};

export const ZERO_INPUTS: Inputs = {
  workOrders: 0,
  ticketUsd: 0,
  unbilledPct: 0,
  weeklyHours: 0,
  hourlyRateUsd: 0,
  targetPct: 0,
};

/** Turns text into a number within range. Empty or invalid text counts as 0. */
export function toNumber(field: Field, raw: string | number): number {
  const value = typeof raw === "number" ? raw : Number(raw.replace(/[$,%\s]/g, ""));
  if (!Number.isFinite(value) || value < 0) return 0;
  const capped = Math.min(value, field.max);
  return field.unit === "count" ? Math.round(capped) : Math.round(capped * 10_000) / 10_000;
}

/** A month is one twelfth of a year, so monthly and annual figures always agree. */
export function estimate(i: Inputs) {
  const unbilledMonthly = (i.workOrders * i.ticketUsd * i.unbilledPct) / 100;
  const hoursAnnual = i.weeklyHours * 52;
  const targetHoursAnnual = (hoursAnnual * i.targetPct) / 100;
  return {
    unbilledMonthly,
    unbilledAnnual: unbilledMonthly * 12,
    hoursMonthly: hoursAnnual / 12,
    hoursAnnual,
    timeCostMonthly: (hoursAnnual * i.hourlyRateUsd) / 12,
    timeCostAnnual: hoursAnnual * i.hourlyRateUsd,
    targetHoursMonthly: targetHoursAnnual / 12,
    targetHoursAnnual,
  };
}

const usdFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usdCentsFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const inputFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });

export const formatUsd = (value: number) => usdFormat.format(value);
export const formatHours = (value: number) =>
  `${numberFormat.format(value)} ${numberFormat.format(value) === "1" ? "hour" : "hours"}`;

/** Shows an input value the way it was entered, with its unit. */
export function formatInput(field: Field, value: number) {
  if (field.unit === "usd") return usdCentsFormat.format(value);
  if (field.unit === "pct") return `${inputFormat.format(value)}%`;
  if (field.unit === "hours") return `${inputFormat.format(value)} ${value === 1 ? "hour" : "hours"}`;
  return inputFormat.format(value);
}

/** Plain-text version for the "Copy summary" button. */
export function summaryText(i: Inputs) {
  const r = estimate(i);
  return [
    `Logixyn: ${ESTIMATOR_NAME}`,
    `https://logixyn.com${ESTIMATOR_PATH}`,
    "",
    "Inputs",
    ...FIELDS.map((f) => `- ${f.label}: ${formatInput(f, i[f.key])}`),
    "",
    "Work that may be unbilled",
    `- Per month: ${formatUsd(r.unbilledMonthly)}`,
    `- Per year: ${formatUsd(r.unbilledAnnual)}`,
    UNBILLED_NOTE,
    "",
    "Time spent reconciling",
    `- Per month: ${formatHours(r.hoursMonthly)} (${formatUsd(r.timeCostMonthly)} at the rate entered)`,
    `- Per year: ${formatHours(r.hoursAnnual)} (${formatUsd(r.timeCostAnnual)} at the rate entered)`,
    ...(i.targetPct > 0
      ? [
          `- Hours you would like to free up: ${formatHours(r.targetHoursMonthly)} per month, ${formatHours(r.targetHoursAnnual)} per year`,
        ]
      : []),
    TIME_NOTE,
    "",
    `${ESTIMATE_NOTE}.`,
  ].join("\n");
}

export const FORMULAS: readonly [string, string][] = [
  ["Work that may be unbilled, per month", "Completed jobs per month × average invoice × share you think go unbilled"],
  ["Work that may be unbilled, per year", "Monthly amount × 12"],
  ["Time spent reconciling, per year", "Hours per week × 52"],
  ["Time spent reconciling, per month", "Annual hours ÷ 12"],
  ["Cost of that time", "Hours × staff cost per hour"],
  ["Hours you would like to free up", "Hours spent reconciling × the share you enter"],
];

export const ESTIMATOR_FAQS = [
  {
    q: "How does the estimator work out its results?",
    a: "It multiplies the numbers you enter. Work that may be unbilled is completed jobs per month times average invoice times the share you think go unbilled. Time spent reconciling is hours per week times 52 for the year, divided by 12 for the month, with the cost shown at the hourly rate you enter.",
  },
  {
    q: "Why are unbilled work and staff time not added together?",
    a: "They are different things. Unbilled work is money you may still be able to invoice. Staff time is capacity, and it becomes a cash saving only if actual spending changes, such as overtime or contractor costs. One combined total would overstate the result.",
  },
  {
    q: "Does a gap mean we lost revenue?",
    a: "Not necessarily. The share is your own guess, and a gap may be a timing or record issue, such as a job completed this month and invoiced next month. Compare your job records with posted invoices before drawing a conclusion.",
  },
  {
    q: "Is anything I enter sent or saved?",
    a: "No. The calculation runs in your browser, and the numbers you enter are not sent to Logixyn or stored. They clear when you leave or reload the page.",
  },
];
