import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/nonprofits/multi-program-grant-compliance-tracking-charlotte");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function MultiProgramGrantComplianceTrackingPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
