import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-autostrada-a2")({
  head: () => areaHead("pomoc-drogowa-autostrada-a2"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-autostrada-a2" />,
});
