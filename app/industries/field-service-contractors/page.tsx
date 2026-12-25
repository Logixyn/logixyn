import { notFound } from "next/navigation";
import VerticalLanding, { verticalLandingMetadata } from "@/components/page/VerticalLanding";
import { getVerticalLanding } from "@/lib/vertical-landings";

const page = getVerticalLanding("/industries/field-service-contractors");

export const metadata = page ? verticalLandingMetadata(page) : {};

export default function FieldServiceContractorsPage() {
  if (!page) notFound();
  return <VerticalLanding page={page} />;
}
