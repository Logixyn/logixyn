import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { faqJsonLd, verticalServiceJsonLd } from "@/lib/json-ld";
import type { VerticalLanding as VerticalLandingData } from "@/lib/vertical-landings";
import AuditButton from "@/components/AuditButton";
import PageHero from "@/components/page/PageHero";
import RelatedLinks from "@/components/page/RelatedLinks";
import CtaBand from "@/components/page/CtaBand";
import GuideBody from "@/components/guides/GuideBody";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";

export function verticalLandingMetadata(page: VerticalLandingData): Metadata {
  return pageMetadata({
    path: page.path,
    title: page.title,
    description: page.description,
  });
}

export default function VerticalLanding({ page }: { page: VerticalLandingData }) {
  const blocks = [...page.body, { faq: page.faqs }];
  return (
    <>
      <BreadcrumbJsonLd path={page.path} />
      <JsonLd
        data={verticalServiceJsonLd({
          name: page.h1,
          description: page.description,
          serviceType: page.serviceType,
          path: page.path,
          audienceType: page.audienceType,
        })}
      />
      <JsonLd data={faqJsonLd(page.faqs, page.path)} />
      <PageHero eyebrow={page.eyebrow} title={page.h1}>
        <p>{page.opening}</p>
        <div className="pt-4">
          <AuditButton href="/contact" label="Discuss Your Project" />
        </div>
      </PageHero>
      <article className="mx-auto max-w-3xl px-4 pb-8 sm:px-6">
        <GuideBody blocks={blocks} />
      </article>
      <RelatedLinks title="Related pages" links={page.related} />
      <CtaBand title={page.ctaTitle} text={page.ctaText} />
    </>
  );
}
