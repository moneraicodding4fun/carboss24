import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-chojna")({
  head: () => areaHead("pomoc-drogowa-chojna"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-chojna" />,
});
