# Release notes

One file for each release. The changelog page, the notes on GitHub and all their pictures come from it.

1. `npm run release -- new 2.7.0` starts the file from the CHANGELOG in `../pawabase`.
2. Write it. Lead with what people can do now, one `##` for each big feature, small things under "Also in this release".
   Add `security: true` or `breaking: true` at the top when they apply: Pawabase Cloud decides from them what it installs by itself.
3. Pick pictures: `npm run release -- sheet` shows them all. New ones go in `src/components/releases/art.tsx`.
4. `npm run release -- draw 2.7.0`, then `npm run release -- check 2.7.0`.
5. Merge, so the page and the pictures are on pawabase.com.
6. Tag Pawabase. Its release workflow takes the notes from `pawabase.com/releases/2.7.0.md`. When the release was made first, `npm run release -- publish 2.7.0` puts them there.

`1.x.yaml` holds the releases before 2.0, when every part had its own version.
