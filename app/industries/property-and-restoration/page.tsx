import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/industries/property-and-restoration");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function PropertyAndRestorationPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
