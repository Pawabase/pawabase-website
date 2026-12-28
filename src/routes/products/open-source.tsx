import { createFileRoute } from "@tanstack/react-router";

import OpenSourcePage from "@/pages/products/OpenSource";

export const Route = createFileRoute("/products/open-source")({ component: OpenSourcePage });
