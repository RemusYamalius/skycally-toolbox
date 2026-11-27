import { createFileRoute, redirect } from "@tanstack/react-router";

// This article was replaced by "How We Test Every Tool Before It Goes Live on Skycally".
// Keep the old address working with a permanent redirect so no visitor or crawler hits a 404.
export const Route = createFileRoute("/blog/silent-bug-costing-ad-revenue-39-pages")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/how-we-test-every-skycally-tool", statusCode: 301 });
  },
});
