import Link from "next/link";

export type RelatedLink = { href: string; label: string };

/** Contextual body links that keep internal paths visible in page copy. */
export default function RelatedLinks({
  title = "Related pages",
  intro,
  links,
}: {
  title?: string;
  intro?: string;
  links: RelatedLink[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      {intro ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{intro}</p> : null}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-accent">
        {links.map((link) => (
          <li key={`${link.label}|${link.href}`}>
            <Link className="underline underline-offset-4" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
