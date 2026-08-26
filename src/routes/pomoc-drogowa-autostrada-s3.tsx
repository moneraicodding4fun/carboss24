import { createFileRoute } from "@tanstack/react-router";
import { LocalAreaPage } from "@/components/LocalAreaPage";
import { areaHead } from "@/lib/local-seo";

export const Route = createFileRoute("/pomoc-drogowa-autostrada-s3")({
  head: () => areaHead("pomoc-drogowa-autostrada-s3"),
  component: () => <LocalAreaPage slug="pomoc-drogowa-autostrada-s3" />,
});
