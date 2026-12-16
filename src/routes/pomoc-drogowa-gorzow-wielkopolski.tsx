import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-gorzow-wielkopolski")({
  head: () => areaHead("pomoc-drogowa-gorzow-wielkopolski"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-gorzow-wielkopolski" />,
});
