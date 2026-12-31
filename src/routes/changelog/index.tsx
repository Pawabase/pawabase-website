import { createFileRoute } from "@tanstack/react-router";

import { Changelog } from "@/pages/changelog/Changelog";

export const Route = createFileRoute("/changelog/")({ component: Changelog });
