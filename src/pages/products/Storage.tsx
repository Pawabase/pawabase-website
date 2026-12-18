import { Copy, DocumentText, Eye, FolderOpen, Gallery, Link21, Lock1, ShieldTick, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Storage: four chapters in the Platform layout. Files and sizes in the pictures are example data. */

const Thumb = ({ c }: { c: string }) => <span className="size-8 shrink-0 rounded-[7px]" style={{ background: c }} />;
const File = () => <span className="grid size-8 shrink-0 place-items-center rounded-[7px] bg-(--panel-2)"><DocumentText size={15} color="var(--soft)" /></span>;

function RulesStage() {
  const rules: [string, string, string][] = [
    ["Read a file", "first segment is the caller", "owner"], ["Upload a new key", "first segment is the caller", "owner"], ["List the bucket", "nobody", "closed"],
    ["Upload over a key", "nobody", "closed"], ["Delete", "first segment is the caller", "owner"],
  ];
  return (
    <>
      <Win title={<><FolderOpen size={15} color="#b5781c" variant="TwoTone" />invoices</>} meta="bucket rules" className="absolute left-0 top-0 h-[560px] w-[580px]">
        {rules.map(([a, r, t]) => <Row key={a} name={a} note={r} tag={t} tone={t === "owner" ? "info" : "dim"} />)}
        <div className="m-4 rounded-[10px] bg-(--panel-2) px-4 py-3">
          <p className={`${mono} m-0 text-[11px] text-(--faint)`}>keys in this bucket</p>
          <p className={`${mono} m-0 mt-2 text-[12.5px] text-(--ink)`}><span className="rounded-[4px] bg-[rgb(59_91_200/0.12)] px-1 text-[#3b5bc8]">usr_ada</span>/2026/invoice-1006.pdf</p>
          <p className={`${mono} m-0 mt-1 text-[12.5px] text-(--ink)`}><span className="rounded-[4px] bg-[rgb(201_138_43/0.14)] px-1 text-[#b5781c]">usr_musa</span>/2026/invoice-0990.pdf</p>
        </div>
      </Win>
      <Win title={<><Avatar s="M" hue="rgb(201 138 43/0.14)" ink="#b5781c" />Musa asks for Ada's file</>} className={`absolute right-0 top-[230px] w-[320px] ${LIFT}`}>
        <Code className="px-4 py-3">{`GET …/usr_ada/2026/invoice-1006.pdf
→ 404`}</Code>
      </Win>
    </>
  );
}
function AddTile() {
  return (
    <Win title="shared-folder" meta="adding isn't overwriting">
      <Row name={<span className={mono}>brief.pdf</span>} note="new key → upload rule" tag="allowed" tone="ok" />
      <Row name={<span className={mono}>plan.pdf</span>} note="existing key → replace rule" tag="refused" tone="stop" />
    </Win>
  );
}
function BrowseTile() {
  return (
    <Win title="avatars" meta="public">
      <Row lead={<Eye size={15} color="#2c8a54" />} name="Open a file at its address" tag="anyone" tone="ok" />
      <Row lead={<Lock1 size={15} color="var(--faint)" />} name="List the keys" tag="nobody" tone="dim" />
    </Win>
  );
}

function UploadStage() {
  return (
    <>
      <Win title="Upload" meta="invoices · application/pdf · 10 MB" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="m-4 grid h-[150px] place-items-center rounded-[12px] border border-dashed border-(--tone)/15 text-[13px] text-(--soft)">Drop files here</div>
        <Row lead={<File />} name="invoice-1006.pdf" note="212 KB · bytes say application/pdf" tag="stored" tone="ok" />
        <Row lead={<File />} name="report.pdf" note="34 MB · larger than 10 MB" tag="too large" tone="stop" />
        <Row lead={<File />} name="photo.pdf" note="named .pdf · bytes say image/jpeg" tag="refused" tone="stop" />
      </Win>
      <Win title="Stored" meta="201" className={`absolute right-0 top-[210px] w-[310px] ${LIFT}`}>
        <Code className="px-4 py-3">{`{ "key": "usr_ada/2026/invoice-1006.pdf",
  "size": 217088,
  "content_type": "application/pdf",
  "etag": "9f2c41…",
  "url": "…/invoices/usr_ada/…" }`}</Code>
      </Win>
    </>
  );
}
function TypesTile() {
  return (
    <Win title="Accepts">
      <div className={`${mono} flex flex-wrap gap-1.5 px-4 py-4 text-[12px]`}>{["image/*", "application/pdf", "text/csv"].map((t) => <span key={t} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-(--ink)">{t}</span>)}<span className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-(--soft)">≤ 10 MB</span></div>
    </Win>
  );
}
function SignedUploadTile() {
  return (
    <Win title="Large files" meta="signed upload link">
      <Row name="Your server signs one key" note="short-lived, for that key only" />
      <Row name="The device sends it straight in" note="nothing passes through your server" tag="direct" tone="info" />
    </Win>
  );
}

function ImageStage() {
  const sizes: [number, string][] = [[1280, "original"], [640, "webp"], [320, "avif"], [64, "avif"]];
  return (
    <>
      <Win title={<><Gallery size={15} color="#7c3aed" variant="TwoTone" />hero.jpg</>} meta="transformations on" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="relative m-4 h-[260px] overflow-hidden rounded-[10px] bg-[linear-gradient(160deg,#f6c99b,#e7898a_45%,#6b5bd6)]">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgb(20_18_40/0.55))]" />
          <svg viewBox="0 0 400 200" className="absolute bottom-0 w-full" aria-hidden><path d="M0 200 L90 110 L150 160 L240 70 L320 150 L400 100 L400 200Z" fill="rgb(20 18 40/0.5)" /></svg>
        </div>
        <div className={`${mono} border-y border-(--tone)/[0.06] px-4 py-3 text-[12px] text-(--ink)`}>…/hero.jpg?<span className="text-[#7c3aed]">width=320&amp;format=avif&amp;quality=70</span></div>
        <div className="flex items-end gap-4 px-4 py-4">
          {sizes.map(([w, f]) => (
            <div key={w} className="flex flex-col items-center gap-1.5">
              <span className="rounded-[6px] bg-[linear-gradient(160deg,#f6c99b,#e7898a_45%,#6b5bd6)]" style={{ width: Math.max(14, w / 14), height: Math.max(10, w / 22) }} />
              <span className={`${mono} text-[10.5px] text-(--faint)`}>{w} · {f}</span>
            </div>
          ))}
        </div>
      </Win>
      <Win title="Options" meta="in the address" className={`absolute right-0 top-[170px] w-[280px] ${LIFT}`}>
        {[["width / height", "any size"], ["fit", "cover, contain…"], ["format", "avif, webp, auto"], ["quality", "1–100"], ["rotate, crop", "as needed"]].map(([k, v]) => <Row key={k} name={<span className={mono}>{k}</span>} note={v} />)}
      </Win>
    </>
  );
}
function OriginalTile() {
  return (
    <Win title="The original never changes">
      <Row name="Made on first request" note="kept for next time" tag="cached" tone="ok" />
      <Row name="Nothing to regenerate" note="no thumbnails to keep in sync" />
    </Win>
  );
}
function ReadRuleTile() {
  return (
    <Win title={<><ShieldTick size={15} color="#3b5bc8" variant="TwoTone" />Same rule, every size</>}>
      <Row name="?width=64" note="checked against the read rule" tag="404 for others" tone="dim" />
    </Win>
  );
}

function LinksStage() {
  return (
    <>
      <Win title={<><Link21 size={15} color="#0e7490" />Share invoice-1006.pdf</>} className="absolute left-0 top-0 h-[560px] w-[560px]">
        <div className={`${mono} mx-4 mt-4 flex h-10 items-center gap-2 rounded-[8px] border border-(--tone)/10 px-3 text-[12px] text-(--ink)`}>files.acme.app/s/9fK2…<Copy size={14} color="var(--soft)" className="ml-auto" /></div>
        <Row name="Expires" right={<span className="text-[12.5px] text-(--ink)">in 7 days</span>} />
        <Row name="Allows" right={<span className="text-[12.5px] text-(--ink)">view only</span>} />
        <Row name="Opened" right={<span className="text-[12.5px] text-(--ink)">3 times</span>} />
        <div className="flex gap-2 px-4 py-3"><Btn dark>Copy link</Btn><Btn>Revoke</Btn></div>
      </Win>
      <Win title="Revoked" meta="just now" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`GET files.acme.app/s/9fK2…
→ the link no longer opens`}</Code>
      </Win>
    </>
  );
}
function SignedTile() {
  return (
    <Win title="Signed links" meta="up to 7 days">
      <Row name="Download button" note="1 hour" tag="signed" tone="info" />
      <Row name="Image in an email" note="7 days" tag="signed" tone="info" />
    </Win>
  );
}
function KeyTile() {
  return (
    <Win title="profiles" meta="the key lives on the record">
      <Row lead={<Thumb c="linear-gradient(135deg,#a5b4fc,#3b5bc8)" />} name="Ada Obi" note={<span className={mono}>avatar_key: usr_ada/me.png</span>} />
      <Row lead={<Warning2 size={15} color="var(--faint)" />} name="Domains move. Keys don't." />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Rules", strong: "Files with the same rules as your data.", rest: "Five rules per bucket, in the same rule language as your tables. One rule on the key keeps everyone to their own folder.", stage: () => <RulesStage />, tiles: [["Adding isn't overwriting.", "New keys and existing keys ask different rules.", () => <AddTile />], ["Public without browsable.", "Every file opens; nobody lists the keys.", () => <BrowseTile />]] },
  { nav: "Uploads", strong: "Checked on the way in.", rest: "Types are decided from the file's real bytes, not the name, with a size limit per bucket.", stage: () => <UploadStage />, tiles: [["Say what a bucket takes.", "Types and the largest size.", () => <TypesTile />], ["Big files go straight in.", "A short-lived link signed for one key.", () => <SignedUploadTile />]] },
  { nav: "Images", strong: "Every size from one original.", rest: "Add width, format and quality to an image's address and that version is served. AVIF and WebP included.", stage: () => <ImageStage />, tiles: [["The original stays.", "Versions are made once and kept.", () => <OriginalTile />], ["Small isn't a loophole.", "Every size follows the read rule.", () => <ReadRuleTile />]] },
  { nav: "Links", strong: "Links for people outside your app.", rest: "Share one file until a time you choose, count the opens, and revoke it in a click.", stage: () => <LinksStage />, tiles: [["Short-lived links.", "Signed for up to seven days.", () => <SignedTile />], ["Keys on records.", "Build the address when you show it.", () => <KeyTile />]] },
];

export default function StoragePage() {
  return (
    <Shell title="File Storage with Access Rules and Share Links | Pawabase" description="Buckets with a rule for every action, uploads checked by their real contents, image versions from the address, signed links and share links you can revoke.">
      <Tour name="Storage" title="Files with the same rules as your data." rest="Uploads, images and documents, checked on the way in and shared on your terms." docs="/storage/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
