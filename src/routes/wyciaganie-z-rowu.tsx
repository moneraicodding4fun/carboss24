import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/wyciaganie-z-rowu")({
  head: () => serviceHead("wyciaganie-z-rowu"),
  component: () => <ServicePillarPage slug="wyciaganie-z-rowu" />,
});
