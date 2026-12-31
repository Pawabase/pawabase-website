import { createFileRoute, notFound } from "@tanstack/react-router";

import { releaseNamed } from "@/lib/releases";
import { ReleasePage } from "@/pages/changelog/Release";

export const Route = createFileRoute("/changelog/$version")({
  loader: ({ params }) => {
    const release = releaseNamed(params.version);
    if (!release) throw notFound();
    return release;
  },
  component: function VersionPage() {
    return <ReleasePage release={Route.useLoaderData()} />;
  },
});
