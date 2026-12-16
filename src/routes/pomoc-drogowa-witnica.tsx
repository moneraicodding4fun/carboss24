import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-witnica")({
  head: () => areaHead("pomoc-drogowa-witnica"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-witnica" />,
});
