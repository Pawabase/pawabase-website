import { createRootRoute, Outlet } from "@tanstack/react-router";

import { CookieConsent } from "@/components/site/CookieConsent";
import { PageHero, SitePage } from "@/components/site/SitePage";

export const Route = createRootRoute({ component: Root, notFoundComponent: NotFound });

function Root() {
  return (
    <>
      <Outlet />
      <CookieConsent />
    </>
  );
}

/** An address that leads nowhere (a post that doesn't exist, a page past the last). */
function NotFound() {
  return (
    <SitePage title="Page not found" description="That page doesn't exist.">
      <PageHero label="404" title="Page not found." quiet="It may have moved." line="That page doesn't exist, or it has moved." compact>
        <a href="/" className="inline-flex h-10 items-center rounded-[10px] bg-(--key) px-4 text-[14.5px] text-(--key-ink) no-underline">Go home</a>
        <a href="/blog" className="inline-flex h-10 items-center rounded-[10px] bg-(--tone)/[0.06] px-4 text-[14.5px] text-(--ink) no-underline">Read the blog</a>
      </PageHero>
    </SitePage>
  );
}
