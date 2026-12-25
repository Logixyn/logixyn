import Link from "next/link";

export function attribution() {
  const url = new URL(window.location.href);
  const fields: Record<string, string> = { source_path: url.pathname };
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "topic"]) {
    const value = url.searchParams.get(key);
    if (value && /^[a-z0-9_-]{1,80}$/i.test(value)) fields[key] = key === "topic" && value === "nova" ? "voice-ai" : value;
  }
  if (URL.canParse(document.referrer)) {
    const ref = new URL(document.referrer);
    fields.referrer = ref.origin === url.origin ? ref.pathname : ref.hostname;
  }
  return fields;
}

export default function InquiryNotice() {
  return <>
    <input type="text" hidden name="_gotcha" tabIndex={-1} autoComplete="off" />
    <p className="text-sm leading-relaxed text-muted">Share only basic contact details and a general description. Do not send confidential client, patient, student, financial, classified, controlled or other restricted information. We use your details to respond to this inquiry. <Link href="/privacy" className="text-accent underline">Privacy notice</Link></p>
  </>;
}
