import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/nonprofits/volunteer-intake-and-donor-reporting-charlotte");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function VolunteerIntakeAndDonorReportingPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
