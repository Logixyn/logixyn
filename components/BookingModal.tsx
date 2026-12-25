"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden />

      {/* Panel */}
      <div className="relative z-10 flex h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-card shadow-[0_32px_80px_rgba(0,0,0,0.7)]" style={{background:"#fff"}}>
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4" style={{borderColor:"#e5e5e5"}}>
          <div>
            <p className="font-heading text-base font-semibold" style={{color:"#0c0a07"}}>Book a free consultation</p>
            <p className="text-xs" style={{color:"#6b6b6b"}}>30 minutes · Google Meet · No obligation</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full transition-colors"
            style={{color:"#6b6b6b"}}
          >
            <X size={18} />
          </button>
        </div>

        {/* Calendar iframe */}
        <iframe
          src={siteConfig.bookCallUrl}
          className="flex-1 w-full border-0"
          title="Book a free consultation"
          allow="payment"
        />
      </div>
    </div>
  );
}
