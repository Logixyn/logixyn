import Reveal from "@/components/Reveal";
import SectionIntro from "./SectionIntro";

// Only list agents that are actually live. Add rows as more go live.
export const liveAgents = [
  {
    name: "Logixyn Voice AI",
    role: "AI receptionist",
    job: "Answers our phone line, qualifies callers, books audits",
  },
];

export default function RunOnAi() {
  return (
    <section className="border-y border-band-line bg-band-bg py-section-lg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro eyebrow="Proof" title="We don't just sell AI. We run on it.">
          The same agents we build for clients run Logixyn every day. If it
          isn&apos;t good enough for our business, we won&apos;t put it in yours.
        </SectionIntro>
        <Reveal>
          <div className="mt-12 overflow-hidden rounded-card border border-band-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-band-card text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Agent</th>
                  <th className="hidden px-5 py-3 font-semibold sm:table-cell">Role</th>
                  <th className="px-5 py-3 font-semibold">What it does for us</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {liveAgents.map((a) => (
                  <tr key={a.name} className="border-t border-band-line">
                    <td className="px-5 py-4 font-heading font-semibold">{a.name}</td>
                    <td className="hidden px-5 py-4 text-muted sm:table-cell">{a.role}</td>
                    <td className="px-5 py-4 text-muted">{a.job}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Live
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
