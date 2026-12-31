import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { onGithub, releaseNamed } from "@/lib/releases";
import { ReleasePage } from "@/pages/changelog/Release";

export const Route = createFileRoute("/changelog/$version")({
  loader: async ({ params }) => {
    // newer than this build, and GitHub answers only so many questions from one network: its own page has the notes
    const release = await releaseNamed(params.version).catch(() => { throw redirect({ href: onGithub(params.version) }); });
    if (!release) throw notFound();
    return release;
  },
  component: function VersionPage() {
    return <ReleasePage release={Route.useLoaderData()} />;
  },
});
