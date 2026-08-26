import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-cychry")({
  head: () => areaHead("pomoc-drogowa-cychry"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-cychry" />,
});
