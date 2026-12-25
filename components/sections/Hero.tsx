"use client";

import Link from "next/link";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CheckCircle2, PhoneIncoming } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import WordReveal from "@/components/WordReveal";
import Magnetic from "@/components/Magnetic";
import NeuralField from "@/components/NeuralField";

import VoiceCallButton from "@/components/VoiceCallButton";

const conversation = [
  { from: "voice", text: "I am the AI receptionist. What time would you prefer for a routine service visit?" },
  { from: "caller", text: "Tomorrow at 8 AM." },
  { from: "voice", text: "I have your request for 8 AM. The office will need to confirm availability." },
] as const;

const outcomes = ["Preferred time captured", "Staff confirmation needed"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${spotX}% ${spotY}%, var(--color-accent-soft), transparent 65%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const enter = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section ref={ref} onPointerMove={onPointerMove} className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0">
        {siteConfig.heroVideoUrl && (
          <video
            autoPlay
            muted
            loop
            playsInline
            src={siteConfig.heroVideoUrl}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        )}
        <motion.div className="bg-grid absolute inset-0" style={reduceMotion ? undefined : { y: gridY }} />
        <motion.div
          className="animate-orb absolute -top-48 left-[8%] h-[560px] w-[560px] rounded-full bg-accent/15 blur-[160px]"
          style={reduceMotion ? undefined : { y: orbY }}
        />
        <motion.div
          className="animate-orb-slow absolute -bottom-64 right-[-6%] h-[520px] w-[520px] rounded-full bg-accent/12 blur-[170px]"
          style={reduceMotion ? undefined : { y: orbY2 }}
        />
        <NeuralField />
        {/* Hidden with CSS so the server and client markup match. */}
        <motion.div className="absolute inset-0 motion-reduce:hidden" style={{ backgroundImage: spotlight }} />
      </div>

      <div className="relative mx-auto grid min-h-[92svh] max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 md:py-32 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...enter(0)}
            className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-pill border border-line bg-surface-muted/80 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-pill bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-pill bg-accent" />
            </span>
            {siteConfig.name}
          </motion.p>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.06] sm:text-6xl lg:text-[4.2rem]">
            <WordReveal text="Intelligent Technology." />{" "}
            <WordReveal text="Global Possibilities." accentFrom={0} delay={0.4} />
          </h1>

          <motion.p {...enter(0.15)} className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Spend less time on manual work. Logixyn is a U.S.-based technology company that builds custom software, connects the systems your team already uses and automates workflows, with voice, chat and AI agents where they fit.
          </motion.p>

          <motion.p {...enter(0.2)} className="answer-first mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Logixyn LLC is a Charlotte, North Carolina technology company. It builds custom software, connects the systems a team already uses, and automates repeatable workflows for businesses, nonprofits, and technology partners. Voice, chat, and AI agents are used where they fit, while staff keep approval of exceptions.
          </motion.p>

          <motion.div {...enter(0.25)} className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
              <Link href="/solutions" className="inline-flex rounded-pill bg-ink px-7 py-3.5 text-sm font-semibold text-surface hover:bg-accent">Explore Our Solutions</Link>
            </Magnetic>
            <Link href="/contact" className="self-center py-3 font-semibold text-accent hover:underline">Discuss Your Project</Link>
            <VoiceCallButton />
          </motion.div>

          
        </div>

        {/* One real scenario, labeled as an example. */}
        <motion.div {...enter(0.9)} className="relative">
          <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]" />
          <div className="relative rounded-card border border-dark-line bg-dark-card/85 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-dark-line pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-pill bg-accent-soft text-accent">
                  <PhoneIncoming size={15} aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">9:47 PM · Incoming call</p>
                  <p className="text-xs text-dark-muted">A homeowner calls about routine maintenance.</p>
                </div>
              </div>
              <span className="rounded-pill border border-dark-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-dark-muted">
                Sample call
              </span>
            </div>

            <div className="flex flex-col gap-3 py-5">
              {conversation.map((line, i) => (
                <div
                  key={i}
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    line.from === "voice"
                      ? "self-start rounded-bl-sm bg-accent-soft text-ink"
                      : "self-end rounded-br-sm bg-band-card text-ink"
                  }`}
                >
                  <span className={`mb-0.5 block text-[10px] font-bold uppercase tracking-wider ${line.from === "voice" ? "text-accent" : "text-dark-muted"}`}>
                    {line.from === "voice" ? "AI receptionist" : "Caller"}
                  </span>
                  {line.text}
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-dark-line pt-4">
              {outcomes.map((o) => (
                <li key={o} className="flex items-center gap-1.5 text-xs font-medium text-dark-muted">
                  <CheckCircle2 size={14} className="text-accent" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
