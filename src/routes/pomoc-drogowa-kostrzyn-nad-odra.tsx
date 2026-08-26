import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-kostrzyn-nad-odra")({
  head: () => areaHead("pomoc-drogowa-kostrzyn-nad-odra"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-kostrzyn-nad-odra" />,
});
