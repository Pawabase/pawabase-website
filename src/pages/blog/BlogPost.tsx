import type { MDXProps } from "mdx/types";
import type { ComponentType } from "react";

import { Icon } from "@/components/Icon";
import { SitePage } from "@/components/site/SitePage";
import { Picture } from "@/components/blog/Figure";
import { COMPONENTS } from "@/components/blog/mdx";
import { Meta, PostCell, Toc } from "@/components/blog/parts";
import { relatedTo, type Cover, type Post, type TocItem } from "@/lib/blog";

import "@/components/blog/blog.css";

/*
 * One post: the way back, the title, who and when, the cover and the text, with the post's sections in a rail beside it (the one being
 * read lit, each a link, so a reader can jump around), then more posts as the list's cards. No share buttons, no author box.
 */

export type Loaded = { Content: ComponentType<MDXProps>; toc: TocItem[]; cover: Cover | null };

export function BlogPost({ post, loaded }: { post: Post; loaded: Loaded }) {
  const { Content, toc, cover } = loaded;
  const related = relatedTo(post);
  return (
    <SitePage title={post.title} description={post.description} rails={false}>
      <section className="bp-layout relative z-[1] mx-auto w-[1320px] max-w-[calc(100%-32px)] pt-20" data-plain="" aria-label={post.title}>
        <div className="bp-post-head">
          <a href="/blog" className="bp-back"><Icon name="arrowRight" size={14} /> Blog</a>
          <h1>{post.title}</h1>
          <Meta post={post} />
        </div>

        {cover && (
          <div className="bp-cover">
            <Picture image={cover.image} lqip={cover.lqip} alt={cover.alt} sizes="(max-width: 800px) 100vw, 760px" eager />
          </div>
        )}

        <article className="bp-article">
          <Content components={COMPONENTS} />
        </article>

        {toc.length > 1 && (
          <aside className="bp-rail" aria-label="On this page">
            <nav className="bp-toc">
              <Toc items={toc} />
            </nav>
          </aside>
        )}
      </section>

      {related.length > 0 && (
        <section className="bp-list bp-related relative z-[1] mx-auto w-[1320px] max-w-[calc(100%-32px)] border-t border-(--line)" aria-labelledby="related-title" data-plain="">
          <div className="bp-related-head">
            <h2 id="related-title">Keep reading</h2>
            <a href="/blog" className="sp-link">All posts <Icon name="arrowRight" size={15} /></a>
          </div>
          <ul className="bp-grid">
            {related.map((p) => <PostCell key={p.slug} post={p} />)}
          </ul>
        </section>
      )}
    </SitePage>
  );
}
