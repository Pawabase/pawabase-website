/** A release as the text GitHub shows: a cover, a picture for each feature, and how to get the version. src/lib/release-notes.ts reads it back. */
import { REPO } from "../../src/lib/release-notes.ts";
import { absolute } from "../../src/seo/site.ts";

export { REPO };
const page = (r) => absolute(r.part ? "/changelog" : `/changelog/${r.version}`);
/** A release's pictures are files of the release itself. */
export const COVER = "cover.webp", SHARE = "share.jpg";
export const featureFile = (section) => `${section.picture.art}.webp`;
export const picturesOf = (r) => [COVER, ...(r.part ? [] : [SHARE]), ...new Set((r.sections ?? []).filter((s) => s.picture).map(featureFile))];
export const fileOf = (tag, name) => `https://github.com/${REPO}/releases/download/${tag}/${name}`;
export const image = (tag, name, alt) => `<img width="1200" alt="${alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" src="${fileOf(tag, name)}" />`;

export const releaseName = (r) => (r.part ? `${r.name} ${r.version}: ${r.title}` : `Pawabase ${r.version}: ${r.title}`);

/** What the page needs to draw the pictures itself. Nobody sees it on GitHub. */
export const hiddenLine = (hidden) => `<!-- pawabase ${JSON.stringify(hidden).replace(/>/g, "\\u003e")} -->`;
const hiddenOf = (r) => {
  const pictures = Object.fromEntries((r.sections ?? []).filter((s) => s.picture && Object.keys(s.picture.given).length).map((s) => [s.picture.art, s.picture.given]));
  return { art: r.art, ...(r.given.from && { from: r.given.from }), ...(r.given.to !== r.version && { to: r.given.to }), summary: r.summary, ...(Object.keys(pictures).length && { pictures }) };
};

/** ``before`` is the tag of the release before it, for the link to every change. */
export function githubNotes(r, before) {
  const out = [`<a href="${page(r)}">${image(r.tag, COVER, releaseName(r))}</a>`];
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
    if (s.picture) out.push(image(r.tag, featureFile(s), s.picture.alt));
    for (const b of s.blocks) out.push(b.list ? b.list.map((l) => `- ${l}`).join("\n") : b.code ? `\`\`\`sh\n${b.code}\n\`\`\`` : b.text);
  }
  out.push(getIt(r.version), [`[Read it on pawabase.com](${page(r)})`, compare].filter(Boolean).join(" · "), hiddenLine(hiddenOf(r)));
  return `${out.join("\n\n")}\n`;
}

/** The notes of a release nobody has written any for: a cover, and what CHANGELOG.md says. */
export const plainNotes = (version, changes) => [
  `<a href="${absolute(`/changelog/${version}`)}">${image(version, COVER, `Pawabase ${version}`)}</a>`,
  changes || `Pawabase ${version} is out.`, getIt(version), `[Read it on pawabase.com](${absolute(`/changelog/${version}`)})`, hiddenLine({ art: "version" }),
].join("\n\n") + "\n";

const getIt = (version) => [`## Get it`, `\`\`\`sh\ndocker pull pawabase/pawabase:${version}\n\`\`\``, ...(hasCore(version) ? [`With a Postgres of your own, use \`pawabase/core:${version}\`.`] : [])].join("\n\n");

/** pawabase/core, the image without Postgres, exists since 2.3; it was also published for 2.2.0. */
const hasCore = (version) => { const [a, b] = version.split(".").map(Number); return a > 2 || (a === 2 && b >= 2); };
