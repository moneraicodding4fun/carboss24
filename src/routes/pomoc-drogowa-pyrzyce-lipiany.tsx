import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-pyrzyce-lipiany")({
  head: () => areaHead("pomoc-drogowa-pyrzyce-lipiany"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-pyrzyce-lipiany" />,
});
