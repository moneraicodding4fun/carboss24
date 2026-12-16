import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/serwis-mobilny-tir")({
  head: () => serviceHead("serwis-mobilny-tir"),
  component: () => <ServicePillarPage slug="serwis-mobilny-tir" />,
});
