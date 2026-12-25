import type { Metadata } from "next";

export function pageMetadata({
  path,
  title,
  description,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}): Metadata {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Logixyn | Technology solutions, custom software and integrations" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { siteName: "Logixyn", type: path.startsWith("/blog/") ? "article" : "website", images: [image], title, description, url: path },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
