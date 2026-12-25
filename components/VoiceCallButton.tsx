import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/** Renders nothing until siteConfig.voicePhone is set. */
export default function VoiceCallButton({
  label = "Call Logixyn Voice AI, our AI receptionist, live",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  if (!siteConfig.voicePhone) return null;
  return (
    <a
      href={`tel:${siteConfig.voicePhone.replace(/[^\d+]/g, "")}`}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-pill border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      <PhoneCall size={16} aria-hidden />
      {label}
    </a>
  );
}
