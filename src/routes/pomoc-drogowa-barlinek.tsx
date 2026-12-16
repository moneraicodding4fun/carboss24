import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-barlinek")({
  head: () => areaHead("pomoc-drogowa-barlinek"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-barlinek" />,
});
