import { Points, ProductArticle } from "@/components/product/Article";

export default function StoragePage() {
  return (
    <ProductArticle
      name="Storage"
      title="File Storage with Access Rules and Share Links | Pawabase"
      description="Buckets with a rule for every action, uploads checked by their real contents, image versions from the address, signed links and share links you can revoke."
      heading="Files with the same rules as your data"
      lead={<p>Buckets for uploads, images and documents, with a rule for every action, uploads checked by what's actually in them, images in any size from their address, and links that end when you say.</p>}
      docs="/storage/overview"
      related={["Access policies", "Database", "Flows"]}
      sections={[
        {
          title: "Most file leaks are a setting someone forgot",
          body: (
            <>
              <p>The usual setup puts files in an object store and writes the rules somewhere else: a public bucket for anything shown in a page, signed URLs generated in a handler for everything else, and an image service bolted on for thumbnails. The rules live in three places, and the bucket that was public for avatars ends up holding invoices.</p>
              <p>In Pawabase the rules are part of the bucket and use the same rule language as your tables.</p>
            </>
          ),
        },
        {
          title: "Five rules per bucket",
          body: (
            <>
              <p>A bucket has a rule for reading a file, uploading to a new key, listing the bucket, uploading over an existing key, and deleting. Two of them surprise people, and both are there on purpose.</p>
              <Points
                items={[
                  ["Adding isn't overwriting", "an upload to a new key asks the upload rule, an upload to an existing key asks the replace rule, so people can add files to a shared folder without overwriting anyone's."],
                  ["Public doesn't have to mean browsable", "listing follows reading when it's unset, so set who may list on every public bucket and avatars stay viewable without the folder being walkable."],
                ]}
              />
              <p>A storage rule decides from the file's key and the person asking. Put the owner's id first in the key, as in <code>7f3c…/2026/contract.pdf</code>, and one rule, “the first segment equals the caller's id”, keeps everyone to their own folder for every action.</p>
            </>
          ),
        },
        {
          title: "Uploads, checked on the way in",
          body: (
            <p>Each bucket can accept only some types, such as <code>image/*</code> or <code>application/pdf</code>, checked against the file's real contents rather than the type the browser claimed, and can set the largest file it takes. The answer to an upload has the key, the size, the content type decided from the bytes, an etag that changes whenever the file is replaced, and the file's stable address. For large files, your server creates a short-lived signed upload link tied to one key, and the device sends the file straight to storage.</p>
          ),
        },
        {
          title: "Every size of an image from one original",
          body: (
            <p>Turn on transformations for a bucket and add options to an image's address: width, height, fit, format (including AVIF and WebP, or automatic), quality, rotation, or a crop. The version is made when it's first asked for and the original never changes, so there are no thumbnails to generate or keep in sync. Resizing works through public addresses, signed links and share links, and the read rule is checked every time, so a small version is never shown to someone who couldn't open the original.</p>
          ),
        },
        {
          title: "Links for people outside your app",
          body: (
            <>
              <p>A <b>share link</b> lets someone with no account open one file until a time you choose, from a minute to a year, as view only, download only, or both. It never grants access to anything else, Studio counts how often it was opened, and a revoked link stops working at once.</p>
              <p>A <b>signed link</b> does the same for a short time, up to seven days, for things like a download button or an image in an email. Public buckets serve files at a stable address on your gateway that doesn't change when the file is replaced.</p>
            </>
          ),
        },
        {
          title: "Files belong to records",
          body: (
            <p>Storage holds the bytes; your tables hold what they mean. Keep the file's key on the record, such as an <code>avatar_key</code> on a profile, and build the address when you show it. A key doesn't change when a domain moves or a link expires. If you run Pawabase on your own servers, point it at local disk or any S3-compatible store and the addresses stay the same.</p>
          ),
        },
      ]}
      questions={[
        ["Can I keep a bucket public without people browsing it?", "Yes. Make it public and set who may list objects to Nobody: every file opens at its address, but nobody can list the keys."],
        ["Do I need to create thumbnails?", "No. Add width, height and format to the image's address and Pawabase serves that version."],
        ["How do I send a file to someone without an account?", "Create a share link from the file in Studio or with a secret key. It opens that one file until it expires or you revoke it."],
      ]}
    />
  );
}
