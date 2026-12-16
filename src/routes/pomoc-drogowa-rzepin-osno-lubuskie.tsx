import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-rzepin-osno-lubuskie")({
  head: () => areaHead("pomoc-drogowa-rzepin-osno-lubuskie"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-rzepin-osno-lubuskie" />,
});
