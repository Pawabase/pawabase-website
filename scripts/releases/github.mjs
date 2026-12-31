/** A release as the text GitHub shows: a cover, a picture for each feature, and how to get the version. */
import { absolute } from "../../src/seo/site.ts";

export const REPO = "Pawabase/pawabase";
const page = (r) => absolute(r.part ? "/changelog" : `/changelog/${r.version}`);
/** Where a release's pictures are, under public/ and on the site. */
export const coverFile = (r) => `releases/${r.tag}/cover.webp`;
export const featureFile = (r, section) => `releases/${r.tag}/${section.picture.art}.webp`;
const image = (file, alt) => `<img width="1200" alt="${alt.replace(/"/g, "&quot;")}" src="${absolute(`/${file}`)}" />`;

export const releaseName = (r) => (r.part ? `${r.name} ${r.version}: ${r.title}` : `Pawabase ${r.version}: ${r.title}`);

/** ``before`` is the tag of the release before it, for the link to every change. */
export function githubNotes(r, before) {
  const out = [`<a href="${page(r)}">${image(coverFile(r), releaseName(r))}</a>`];
  const compare = before && `[Every change since ${before}](https://github.com/${REPO}/compare/${before}...${r.tag})`;
  if (r.part) {
    out.push(r.summary);
    if (r.items.length) out.push(r.items.map((i) => `- ${i}`).join("\n"));
    out.push("---", [`This is from Pawabase 1, when every part had a version of its own. Since 2.0 it is [one program](${absolute("/changelog/2.0.0")}).`, `[Get the latest release →](https://github.com/${REPO}/releases/latest)`].join(" "));
    if (compare) out.push(compare);
    return `${out.join("\n\n")}\n`;
  }
  // Pawabase Cloud looks for these two words in the notes (its api/src/updates/releases.rs) to know what it may install by itself
  if (r.security) out.push("<!-- ### Security -->\n**This release fixes a security problem. Update soon.**");
  if (r.breaking) out.push("<!-- ### Breaking -->\n**This release changes what is stored. Make a backup before you update.**");
  for (const s of r.sections) {
    if (s.heading) out.push(`## ${s.heading}`);
    if (s.picture) out.push(image(featureFile(r, s), s.picture.alt));
    for (const b of s.blocks) out.push(b.list ? b.list.map((l) => `- ${l}`).join("\n") : b.code ? `\`\`\`sh\n${b.code}\n\`\`\`` : b.text);
  }
  out.push("## Get it", `\`\`\`sh\ndocker pull pawabase/pawabase:${r.version}\n\`\`\``);
  if (hasCore(r.version)) out.push(`With a Postgres of your own, use \`pawabase/core:${r.version}\`.`);
  out.push([`[Read it on pawabase.com](${page(r)})`, compare].filter(Boolean).join(" · "));
  return `${out.join("\n\n")}\n`;
}

/** pawabase/core, the image without Postgres, exists since 2.3; it was also published for 2.2.0. */
export const hasCore = (version) => { const [a, b] = version.split(".").map(Number); return a > 2 || (a === 2 && b >= 2); };

/** The tag before each release: the older version of Pawabase, or of the same part. */
export function tagBefore(r, { releases, parts }) {
  const list = r.part ? parts.filter((p) => p.part === r.part).sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true })) : releases;
  return list[list.findIndex((x) => x.tag === r.tag) + 1]?.tag;
}
