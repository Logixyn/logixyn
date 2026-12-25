import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Logixyn" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-4 py-section sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        That address is not a page on this site. Use the links below to return
        to Logixyn services, solutions or contact.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex rounded-pill bg-accent px-6 py-3 text-sm font-semibold text-surface"
        >
          Back to home
        </Link>
        <Link href="/services" className="inline-flex py-3 text-sm font-semibold text-accent underline">
          View capabilities
        </Link>
        <Link href="/contact" className="inline-flex py-3 text-sm font-semibold text-accent underline">
          Contact Logixyn
        </Link>
      </div>
    </section>
  );
}
