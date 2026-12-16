import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/transport-maszyn-i-lodzi")({
  head: () => serviceHead("transport-maszyn-i-lodzi"),
  component: () => <ServicePillarPage slug="transport-maszyn-i-lodzi" />,
});
