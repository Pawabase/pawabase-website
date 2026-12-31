# Release notes

They live on GitHub, in the [releases of Pawabase](https://github.com/Pawabase/pawabase/releases): the words, the title and the pictures.
This site keeps no copy. The build reads them for `/changelog`, and the page asks GitHub again when it is opened, so a new release or a
corrected word is there without a deploy.

A release gets a cover and what its CHANGELOG says by itself, from Pawabase's release workflow. To give it notes worth reading:

1. `npm run release -- new 2.9.0` starts a draft from the CHANGELOG in `../pawabase`. Drafts are in `drafts/`, which is not in git.
2. Write it. Lead with what people can do now, one `##` for each big feature, small things under "Also in this release".
   Add `security: true` or `breaking: true` at the top when they apply: Pawabase Cloud decides from them what it installs by itself.
3. Pick pictures: `npm run release -- sheet` shows them all. New ones go in `src/components/releases/art.tsx`.
4. `npm run release -- draw 2.9.0`, then `npm run release -- check 2.9.0`.
5. Once the release is out, `npm run release -- publish 2.9.0`.

A small correction can be made on GitHub itself. Leave the hidden last line (`<!-- pawabase … -->`): it tells the page which drawings to use.
`npm run release -- pictures` checks that every release has a picture that loads.
