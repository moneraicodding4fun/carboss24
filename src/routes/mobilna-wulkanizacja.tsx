import { createFileRoute } from "@tanstack/react-router";
import { ServicePillarPage } from "@/components/ServicePillarPage";
import { serviceHead } from "@/lib/services-seo";

export const Route = createFileRoute("/mobilna-wulkanizacja")({
  head: () => serviceHead("mobilna-wulkanizacja"),
  component: () => <ServicePillarPage slug="mobilna-wulkanizacja" />,
});
