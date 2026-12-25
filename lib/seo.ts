import type { Metadata } from "next";

export function pageMetadata({
  path,
  title,
  description,
  noindex = false,
  publishedTime,
}: {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  publishedTime?: string;
}): Metadata {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Logixyn | Technology solutions, custom software and integrations" };
  const isArticle = path.startsWith("/blog/") || path.startsWith("/resources/");
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: "Logixyn",
      locale: "en_US",
      type: isArticle ? "article" : "website",
      images: [image],
      title,
      description,
      url: path,
      ...(isArticle && publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
