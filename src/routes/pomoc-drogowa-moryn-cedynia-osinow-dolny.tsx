import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-moryn-cedynia-osinow-dolny")({
  head: () => areaHead("pomoc-drogowa-moryn-cedynia-osinow-dolny"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-moryn-cedynia-osinow-dolny" />,
});
