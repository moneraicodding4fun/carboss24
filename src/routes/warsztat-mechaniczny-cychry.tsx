import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/warsztat-mechaniczny-cychry")({
  head: () => serviceHead("warsztat-mechaniczny-cychry"),
  component: () => <ServicePillarPage slug="warsztat-mechaniczny-cychry" />,
});
