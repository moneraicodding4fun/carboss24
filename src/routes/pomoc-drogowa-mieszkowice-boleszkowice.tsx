import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-mieszkowice-boleszkowice")({
  head: () => areaHead("pomoc-drogowa-mieszkowice-boleszkowice"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-mieszkowice-boleszkowice" />,
});
