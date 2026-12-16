import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/awaryjne-odpalanie-dowoz-paliwa")({
  head: () => serviceHead("awaryjne-odpalanie-dowoz-paliwa"),
  component: () => <ServicePillarPage slug="awaryjne-odpalanie-dowoz-paliwa" />,
});
