import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/holowanie-laweta")({
  head: () => serviceHead("holowanie-laweta"),
  component: () => <ServicePillarPage slug="holowanie-laweta" />,
});
