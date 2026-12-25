import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/json-ld";

/** Emits BreadcrumbList JSON-LD for a known route. Unknown paths are skipped. */
export default function BreadcrumbJsonLd({ path }: { path: string }) {
  const data = breadcrumbJsonLd(path);
  if (!data) return null;
  return <JsonLd data={data} />;
}
