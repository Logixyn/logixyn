"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { PhoneIncoming, PhoneForwarded, CalendarCheck, MessageSquareText } from "lucide-react";
import Reveal from "@/components/Reveal";
import AuditButton from "@/components/AuditButton";
import VoiceCallButton from "@/components/VoiceCallButton";
import { siteConfig } from "@/lib/site-config";

/*
 * Scripted, clearly-labeled simulation of the AI Receptionist Platform.
 * (Could be upgraded to a real Claude-powered demo via a route handler later.)
 */

type Line = { from: "caller" | "ai"; text: string };

const script: Line[] = [
  { from: "caller", text: "Hi — do you have anything open tomorrow afternoon?" },
  { from: "ai", text: "We do! I can book you at 2:30 PM with Sarah. Can I get your name?" },
  { from: "caller", text: "Jess Martinez." },
  { from: "ai", text: "You're all set, Jess — tomorrow at 2:30 PM. I just texted you a confirmation." },
];

const TYPING_MS = 900;
const HOLD_MS = 1400;
const RESTART_MS = 5200;

export default function AiDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-120px" });
  const reduceMotion = useReducedMotion();
  // step: 0..script.length lines shown; script.length+1 = booking chip shown
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setStep(script.length + 1);
      return;
    }
    if (!inView) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(
        setTimeout(() => {
          if (!cancelled) fn();
        }, ms)
      );
    };

    const runFrom = (i: number) => {
      if (i > script.length) {
        at(RESTART_MS, () => {
          setStep(0);
          setTyping(false);
          runFrom(0);
        });
        return;
      }
      const isAiNext = script[i - 1]?.from === "ai" || i === script.length;
      const delay = i === 0 ? 600 : isAiNext ? TYPING_MS + HOLD_MS : HOLD_MS;
      if (script[i - 1]?.from === "caller" || i === script.length) setTyping(i < script.length);
      at(delay, () => {
        setTyping(false);
        setStep(i + 1);
        runFrom(i + 1);
      });
    };

    setStep(0);
    runFrom(0);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduceMotion]);

  const visible = script.slice(0, Math.min(step, script.length));
  const showChip = step > script.length;

  return (
    <section id="voice" className="border-y border-line bg-surface-muted py-section-lg">
      <div
        ref={sectionRef}
        className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2"
      >
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Meet Logixyn Voice AI
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold sm:text-5xl">
            {siteConfig.voicePhone
              ? "Don't take our word for it. Call Logixyn Voice AI."
              : "Meet Logixyn Voice AI, our AI receptionist."}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Logixyn Voice AI is the AI receptionist that answers every call to Logixyn, day
            or night. She answers questions, learns what your business needs,
            and books your audit on our calendar.
            {siteConfig.voicePhone && " Call her and hear what your customers would hear."}
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-center gap-3">
              <PhoneIncoming size={17} className="text-accent" aria-hidden />
              Answers every call, 24/7
            </li>
            <li className="flex items-center gap-3">
              <CalendarCheck size={17} className="text-accent" aria-hidden />
              Books appointments straight into your calendar
            </li>
            <li className="flex items-center gap-3">
              <MessageSquareText size={17} className="text-accent" aria-hidden />
              Sends text confirmations and follow-ups
            </li>
            <li className="flex items-center gap-3">
              <PhoneForwarded size={17} className="text-accent" aria-hidden />
              Routes urgent calls to a real person
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <VoiceCallButton label="Call Logixyn Voice AI now" />
            {!siteConfig.voicePhone && <AuditButton href="#audit" />}
          </div>
          {siteConfig.voicePhone && (
            <p className="mt-4 text-xs text-muted">
              Live AI demo. Logixyn Voice AI is built and run by Logixyn.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-card border border-line bg-surface p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-pill bg-accent opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-pill bg-accent" />
                </span>
                <span className="text-sm font-semibold">Incoming call</span>
              </div>
              <span className="rounded-pill border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                Example conversation
              </span>
            </div>

            <div className="flex min-h-[280px] flex-col justify-end gap-3 py-5" aria-live="polite">
              <AnimatePresence initial={false}>
                {visible.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      line.from === "ai"
                        ? "self-start rounded-bl-sm bg-accent-soft text-ink"
                        : "self-end rounded-br-sm bg-band-card text-ink"
                    }`}
                  >
                    {line.from === "ai" && (
                      <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-accent">
                        Logixyn Voice AI
                      </span>
                    )}
                    {line.text}
                  </motion.div>
                ))}
                {typing && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-1.5 self-start rounded-2xl rounded-bl-sm bg-accent-soft px-4 py-3"
                    aria-label="AI is responding"
                  >
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-pill bg-accent"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                      />
                    ))}
                  </motion.div>
                )}
                {showChip && (
                  <motion.div
                    key="chip"
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 flex items-center gap-2 self-center rounded-pill border border-accent/40 bg-accent-soft px-4 py-2 text-xs font-semibold text-accent"
                  >
                    <CalendarCheck size={14} aria-hidden />
                    Appointment created · SMS confirmation sent
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
