"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Boxes,
  FolderKanban,
  User,
  Mail,
  MessagesSquare,
  Search,
  CornerDownLeft,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type Action = {
  label: string;
  hint: string;
  icon: typeof Home;
  run: (router: ReturnType<typeof useRouter>) => void;
};

const actions: Action[] = [
  { label: "Home", hint: "Go to page", icon: Home, run: (r) => r.push("/") },
  { label: "Services", hint: "Go to page", icon: Boxes, run: (r) => r.push("/services") },
  { label: "Case Studies", hint: "Go to page", icon: FolderKanban, run: (r) => r.push("/portfolio") },
  { label: "About", hint: "Go to page", icon: User, run: (r) => r.push("/about") },
  { label: "Contact", hint: "Go to page", icon: Mail, run: (r) => r.push("/contact") },
  {
    label: siteConfig.ctaLabel,
    hint: "Go to page",
    icon: MessagesSquare,
    run: (r) => r.push(siteConfig.ctaHref),
  },
  {
    label: "Contact us",
    hint: "Send a message",
    icon: Mail,
    run: () => (window.location.href = "/contact"),
  },
];

/** ⌘K / Ctrl+K quick-navigation palette. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const runAction = (action: Action) => {
    close();
    action.run(router);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-surface/70 px-4 pt-[18vh] backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="w-full max-w-lg overflow-hidden rounded-card border border-line bg-surface-muted shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-muted" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelected((s) => Math.min(s + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelected((s) => Math.max(s - 1, 0));
                  } else if (e.key === "Enter" && filtered[selected]) {
                    runAction(filtered[selected]);
                  }
                }}
                placeholder="Where to?"
                className="w-full bg-transparent py-3.5 text-sm text-ink outline-none placeholder:text-muted"
                aria-label="Search actions"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] font-medium text-muted">
                ESC
              </kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">
                  Nothing found.
                </li>
              )}
              {filtered.map((action, i) => (
                <li key={action.label} role="option" aria-selected={i === selected}>
                  <button
                    type="button"
                    onClick={() => runAction(action)}
                    onMouseEnter={() => setSelected(i)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      i === selected ? "bg-accent-soft text-ink" : "text-muted"
                    }`}
                  >
                    <action.icon size={16} className="text-accent" aria-hidden />
                    <span className="flex-1 font-medium">{action.label}</span>
                    <span className="text-xs text-muted">{action.hint}</span>
                    {i === selected && (
                      <CornerDownLeft size={13} className="text-muted" aria-hidden />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
