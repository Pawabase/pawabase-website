import { Buildings, FingerScan, Lock1, Profile2User, ShieldTick, Sms, Timer1, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Authentication: five chapters in the Platform layout. People and companies in the pictures are example data. */

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" /><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" /><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" /></svg>
);

function MethodsStage() {
  return (
    <>
      <Win title="Sign in to Acme" meta="acme.app/login" className="absolute left-0 top-0 h-[560px] w-[520px]">
        <div className="px-8 pt-8">
          <div className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-(--line) text-[12.5px] text-(--ink)"><Google />Continue with Google</div>
          <div className="mt-2 flex h-10 items-center justify-center gap-2 rounded-[8px] border border-(--line) text-[12.5px] text-(--ink)"><FingerScan size={16} color="currentColor" />Sign in with a passkey</div>
          <div className="my-5 flex items-center gap-3 text-[11.5px] text-(--faint)"><i className="h-px flex-1 bg-(--line)" />or<i className="h-px flex-1 bg-(--line)" /></div>
          <p className="m-0 text-[12px] text-(--soft)">Email</p>
          <div className="mt-1.5 flex h-10 items-center rounded-[8px] border border-(--faint) px-3 text-[12.5px] text-(--ink)">ada@acme.io</div>
          <div className="mt-4 flex h-10 items-center justify-center rounded-[8px] bg-(--key) text-[12.5px] text-(--key-ink)">Email me a code</div>
        </div>
      </Win>
      <Win title={<><Sms size={15} color="var(--soft)" variant="TwoTone" />Your code</>} meta="ada@acme.io" className={`absolute right-0 top-[190px] w-[330px] ${LIFT}`}>
        <div className="flex justify-center gap-2 px-4 py-5">{"481906".split("").map((d, i) => <span key={i} className={`${mono} grid h-11 w-9 place-items-center rounded-[8px] border border-(--line) text-[15px] text-(--ink)`}>{d}</span>)}</div>
        <p className="m-0 px-4 pb-4 text-center text-[11.5px] text-(--soft)">Works in in-app browsers and on another device.</p>
      </Win>
    </>
  );
}
function OneAccountTile() {
  return (
    <Win title="Ada Obi" meta="one account">
      <Row lead={<Google />} name="Google" note="linked Mar 2" />
      <Row lead={<FingerScan size={16} color="var(--soft)" />} name="Passkey · MacBook" note="linked today" />
      <Row lead={<Lock1 size={16} color="var(--soft)" />} name="Password" note="set Feb 11" />
    </Win>
  );
}
function GuestTile() {
  return (
    <Win title="Guest" meta="before sign-up">
      <Row lead={<Avatar s="G" hue="var(--cell)" ink="var(--soft)" />} name="usr_guest_7f…" note="real id, real session" tag="guest" tone="dim" />
      <Row lead={<Avatar s="A" />} name="Signed up as Ada" note="cart and history kept" tag="upgraded" tone="ok" />
    </Win>
  );
}

function SessionStage() {
  return (
    <>
      <Win title={<><Timer1 size={15} color="var(--soft)" />Session</>} meta="Ada · Chrome on macOS" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="px-5 pt-6">
          <p className={`${mono} m-0 text-[11px] text-(--faint)`}>access token · 15 min</p>
          <div className="mt-2 flex gap-1">{Array.from({ length: 8 }, (_, i) => <i key={i} className="h-2 flex-1 rounded-full" style={{ background: i < 5 ? "#8fb2ff" : "var(--cell)", opacity: 0.35 + i * 0.08 }} />)}</div>
          <p className={`${mono} m-0 mt-6 text-[11px] text-(--faint)`}>refresh token · session ends after 30 days unused</p>
          <div className="mt-2 h-2 rounded-full bg-(--cell)"><i className="block h-2 w-[22%] rounded-full bg-(--t-ok)" /></div>
        </div>
        <div className="mt-6 border-t border-(--line)">
          <Row name="Renewed quietly" note="before the old token ran out" tag="09:41" tone="ok" />
          <Row name="One refresh for all tabs" note="shared by the client" tag="3 tabs" tone="info" />
          <Row name="Each refresh token works once" note="used again means copied" tag="one use" tone="dim" />
        </div>
      </Win>
      <Win title={<><Warning2 size={15} color="#f08a8a" variant="Bold" />Refresh token reused</>} className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Row name="Session ended" note="every token in it stopped" tag="ended" tone="stop" />
        <Row name="Ada signs in again" note="the copy is worth nothing" tag="safe" tone="ok" />
      </Win>
    </>
  );
}
function DevicesTile() {
  return (
    <Win title="Sessions" meta="Ada">
      <Row name="Chrome on macOS" note="this device" tag="active" tone="ok" />
      <Row name="Safari on iPhone" note="2 days ago" right={<Btn>End</Btn>} />
    </Win>
  );
}
function CapTile() {
  return (
    <Win title="Limits">
      <Row name="Sessions per person" right={<span className="text-[12px] text-(--ink)">5</span>} />
      <Row name="Access token life" right={<span className="text-[12px] text-(--ink)">15 min</span>} />
    </Win>
  );
}

function ClaimsStage() {
  return (
    <>
      <Win title="Access token" meta="decoded" className="absolute left-0 top-0 h-[560px] w-[540px]">
        <Code className="px-5 py-4 text-[12px] leading-[1.85]">{`{
  "sub": "usr_ada…",
  "email": "ada@acme.io",
  "roles": ["staff"],
  "permissions": ["orders:*", "refunds:create"],
  "org": "org_acme…",
  "org_role": "admin",
  "aal": "aal2",
  "exp": 1766050200
}`}</Code>
      </Win>
      <Win title={<><ShieldTick size={15} color="var(--soft)" variant="TwoTone" />refunds · create</>} className={`absolute right-0 top-[190px] w-[330px] ${LIFT}`}>
        <Row name="has permission refunds:create" tag="yes" tone="ok" />
        <Row name="signed in with a second step" tag="yes" tone="ok" />
        <Row name="Allowed" note="decided on the server" tag="200" tone="ok" />
      </Win>
    </>
  );
}
function EverywhereTile() {
  return (
    <Win title="Read by every rule">
      {["tables", "buckets", "channels", "functions"].map((t) => <Row key={t} name={t} tag="auth.*" tone="info" />)}
    </Win>
  );
}
function OwnTile() {
  return (
    <Win title="Add your own">
      <Row name={<span className={mono}>plan: "pro"</span>} note="added by a function as the token is made" tag="yours" tone="violet" />
    </Win>
  );
}

function OrgStage() {
  return (
    <>
      <Win title={<><Buildings size={15} color="var(--soft)" variant="TwoTone" />Acme Ltd</>} meta="organization" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row lead={<Avatar s="AO" />} name="Ada Obi" note="ada@acme.io" tag="admin" tone="info" />
        <Row lead={<Avatar s="TB" hue="rgb(44 138 84/0.12)" ink="#6cc392" />} name="Tunde Bello" note="Finance team" tag="member" tone="dim" />
        <Row lead={<Avatar s="KL" hue="rgb(124 58 237/0.12)" ink="#b8a0ff" />} name="Kemi Lawal" note="Support team" tag="member" tone="dim" />
        <Row lead={<Avatar s="?" hue="var(--cell)" ink="var(--soft)" />} name="musa@partner.ng" note="invited by Ada" tag="invited" tone="wait" />
        <div className="m-4 rounded-[10px] bg-(--panel-2) p-4">
          <p className="m-0 text-[12px] text-(--soft)">Your rules can read it</p>
          <p className={`${mono} m-0 mt-1 text-[12px] text-(--ink)`}>record.org_id = auth.org_id</p>
        </div>
      </Win>
      <Win title="Roles" meta="in Acme" className={`absolute right-0 top-[230px] w-[310px] ${LIFT}`}>
        <Row name="Admin" note="everything in Acme" />
        <Row name="Member" note="their team's work" />
        <Row name="Accountant" note="invoices only" tag="yours" tone="info" />
      </Win>
    </>
  );
}
function RoleTile() {
  return (
    <Win title="Made by you">
      <div className="flex flex-wrap gap-1.5 px-4 py-4">{["Owner", "Admin", "Accountant", "Driver", "Support"].map((p) => <span key={p} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-[11.5px] text-(--ink)">{p}</span>)}</div>
    </Win>
  );
}
function TeamsTile() {
  return (
    <Win title="Teams" meta="inside Acme">
      <Row name="Finance" note="3 people" /><Row name="Support" note="7 people" />
    </Win>
  );
}

function ProtectStage() {
  const steps: [string, string, string][] = [
    ["Sign-up limited to domains", "acme.io, partner.ng", "on"], ["A password worth having", "common ones are refused", "on"], ["Email confirmed", "before the first sign-in", "on"],
    ["Lockout", "after repeated failures", "armed"], ["Second step", "authenticator app", "required"],
  ];
  return (
    <>
      <Win title={<><ShieldTick size={15} color="var(--soft)" variant="TwoTone" />A sign-in, step by step</>} className="absolute left-0 top-0 h-[560px] w-[560px]">
        {steps.map(([n, note, t], i) => <Row key={n} lead={<span className={`${mono} w-5 text-[11px] text-(--faint)`}>0{i + 1}</span>} name={n} note={note} tag={t} tone={i === 4 ? "wait" : "ok"} />)}
      </Win>
      <Win title="Sign-in log" meta="Ada" className={`absolute right-0 top-[250px] w-[300px] ${LIFT}`}>
        <Row name="Wrong password" note="Lagos · 09:12" tag="failed" tone="stop" />
        <Row name="Signed in · 2FA" note="Lagos · 09:13" tag="ok" tone="ok" />
      </Win>
    </>
  );
}
function TwoStepTile() {
  return (
    <Win title="Second step">
      <Row name="Authenticator app" tag="on" tone="ok" /><Row name="Emailed codes" tag="on" tone="ok" /><Row name="Backup codes" tag="10 left" tone="info" />
    </Win>
  );
}
function PeopleTile() {
  return (
    <Win title={<><Profile2User size={15} color="var(--soft)" variant="TwoTone" />Users</>} meta="Ada">
      <Row name="Block or sign out" note="everywhere, at once" />
      <Row name="Every sign-in" note="when, and from where" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Ways in", strong: "Every way in, one account at the end.", rest: "Passwords, passkeys, magic links, Google and GitHub. Guests can look around first and sign up later.", stage: () => <MethodsStage />, tiles: [["Many ways, one person.", "Each method is linked to the same user.", () => <OneAccountTile />], ["Guests before sign-up.", "Upgraded later without losing anything.", () => <GuestTile />]] },
  { nav: "Sessions", strong: "The session looks after itself.", rest: "It is kept, renewed and shared between tabs without a line from you. If someone copies a token, the session ends.", stage: () => <SessionStage />, tiles: [["See every device.", "End a session from Studio or the app.", () => <DevicesTile />], ["Your limits.", "Token life and sessions per person.", () => <CapTile />]] },
  { nav: "Tokens", strong: "Your rules know who's calling.", rest: "Who they are, their role and their team travel with every request, so nobody has to be trusted on their word.", stage: () => <ClaimsStage />, tiles: [["One set of facts, every rule.", "Tables, files, channels, functions.", () => <EverywhereTile />], ["Add your own facts.", "A plan, a region, anything your rules need.", () => <OwnTile />]] },
  { nav: "Organizations", strong: "Built for apps that sell to companies.", rest: "Invite people, put them in teams and give them roles. Your rules can read all of it.", stage: () => <OrgStage />, tiles: [["Roles you name.", "Call them what your users would.", () => <RoleTile />], ["Teams inside.", "Group people the way the company does.", () => <TeamsTile />]] },
  { nav: "Protection", strong: "The locks are already fitted.", rest: "Choose which email domains may join, lock out guessers, and ask for a second step.", stage: () => <ProtectStage />, tiles: [["Second steps.", "Apps, emailed codes, backup codes.", () => <TwoStepTile />], ["Help someone quickly.", "From one page in Studio.", () => <PeopleTile />]] },
];

export default function AuthenticationPage() {
  return (
    <Shell title="Authentication: Passkeys, Social Login, MFA and Teams | Pawabase" description="Sign-in for your app: passwords, passkeys, magic links, Google and GitHub, two-step verification, organizations, roles and sessions, tied to your rules.">
      <Tour name="Authentication" title="Sign-in that is already finished." rest="People can create an account in your app this afternoon." docs="/auth/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
