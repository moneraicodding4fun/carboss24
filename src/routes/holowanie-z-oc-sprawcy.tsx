import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/holowanie-z-oc-sprawcy")({
  head: () => serviceHead("holowanie-z-oc-sprawcy"),
  component: () => <ServicePillarPage slug="holowanie-z-oc-sprawcy" />,
});
