import index from "@/content/releases.json";
import { SOURCE } from "@/lib/links";

/** The release notes, from src/content/releases.json (scripts/releases/collect.mjs writes it from content/releases). */

export type Block = { text?: string; list?: string[]; code?: string };
export type Given = { from?: string; to?: string };
export type Section = { heading?: string; picture?: { alt: string; art: string; given: Given }; blocks: Block[] };
export type Release = { version: string; tag: string; date: string; title: string; summary: string; art: string; given: Given; security?: boolean; breaking?: boolean; sections: Section[] };
export type PartRelease = { tag: string; date: string; title: string; name: string; version: string };

export const RELEASES = index.releases as Release[];
export const PARTS = index.parts as PartRelease[];

export const releaseNamed = (version: string) => RELEASES.find((r) => r.version === version);
/** What a release opens with, its features (they have a picture) and the rest. */
export const introOf = (r: Release) => r.sections.find((s) => !s.heading)?.blocks ?? [];
export const featuresOf = (r: Release) => r.sections.filter((s) => s.heading && s.picture);
export const restOf = (r: Release) => r.sections.filter((s) => s.heading && !s.picture);
/** A release made to try something, or with a line or two in it: shown small. */
export const isSmall = (r: Release) => r.art === "version";

export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const longDay = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const onGithub = (tag: string) => `${SOURCE}/releases/tag/${tag}`;
