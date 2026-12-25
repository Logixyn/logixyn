import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/nonprofits/grant-and-impact-reporting");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function GrantAndImpactReportingPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
