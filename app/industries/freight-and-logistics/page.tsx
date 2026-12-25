import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/industries/freight-and-logistics");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function FreightAndLogisticsPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
