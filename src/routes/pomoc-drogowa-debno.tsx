import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-debno")({
  head: () => areaHead("pomoc-drogowa-debno"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-debno" />,
});
