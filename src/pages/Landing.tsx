import { DevLanding } from "@/components/dev/DevLanding";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, usePageMeta } from "@/hooks/usePageMeta";

/*
 * The home page (2026-12-18): laid out to the reference recording's measurements (see components/dev). The words are placeholders
 * until the copy is written. The earlier sections still live in src/components/home and src/components/landing, unused.
 */
export default function Landing() {
  usePageMeta(DEFAULT_TITLE, DEFAULT_DESCRIPTION);
  return <DevLanding />;
}
