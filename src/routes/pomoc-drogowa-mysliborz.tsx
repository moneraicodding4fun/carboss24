import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-mysliborz")({
  head: () => areaHead("pomoc-drogowa-mysliborz"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-mysliborz" />,
});
