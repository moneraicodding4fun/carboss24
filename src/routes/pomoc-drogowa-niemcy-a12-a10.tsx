import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-niemcy-a12-a10")({
  head: () => areaHead("pomoc-drogowa-niemcy-a12-a10"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-niemcy-a12-a10" />,
});
