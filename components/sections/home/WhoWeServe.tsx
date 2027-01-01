import Link from "next/link";
import { ArrowRight, Store, HeartHandshake, Landmark, Blocks } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionIntro from "./SectionIntro";

export default function WhoWeServe() {
  return (
    <section className="border-y border-band-line bg-band-bg py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="Who we serve" title="Find the right starting point." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
              <Store size={26} className="text-accent" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-5 font-heading text-xl font-semibold">Businesses</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Field service companies, property managers, professional
                offices, salons, and other teams that want fewer manual steps
                and tools that work together.
              </p>
              <Link href="/industries" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent hover:underline">
                Explore your industry <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
              <HeartHandshake size={26} className="text-accent" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-5 font-heading text-xl font-semibold">Nonprofits &amp; education</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Explore volunteer scheduling, donor communication and school websites with staff oversight. We also provide{" "}
                <Link href="/nonprofits/it-support-charlotte" className="text-accent underline underline-offset-4">
                  IT support for Charlotte nonprofits
                </Link>
                .
              </p>
              <Link
                href="/nonprofits"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent hover:underline"
              >
                See how we help nonprofits
                <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
              <Landmark size={26} className="text-accent" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-5 font-heading text-xl font-semibold">Government &amp; teaming</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">Discuss a software prototype, API connector or testing assignment for a prime contractor.</p>
              <Link href="/government" className="mt-auto pt-6 text-sm font-semibold text-accent hover:underline">Discuss teaming</Link>
            </div>
          </Reveal>
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-card border border-band-line bg-band-card p-7">
              <Blocks size={26} className="text-accent" strokeWidth={1.75} aria-hidden />
              <h3 className="mt-5 font-heading text-xl font-semibold">Technology partners</h3>
              <p className="mt-3 text-sm text-muted">Bring us a gap in your product or implementation plan, from an API connector to a customer portal.</p>
              <Link href="/partners" className="mt-auto pt-6 text-sm font-semibold text-accent hover:underline">Explore technology partnerships</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
