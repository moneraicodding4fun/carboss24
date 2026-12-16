import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-slubice-swiecko")({
  head: () => areaHead("pomoc-drogowa-slubice-swiecko"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-slubice-swiecko" />,
});
