import { Buildings, FingerScan, Key, Lock1, Profile2User, ShieldTick, Sms, Timer1, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Avatar, Btn, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Authentication: five chapters in the Platform layout. People and companies in the pictures are example data. */

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" /><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" /><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" /></svg>
);

function MethodsStage() {
  return (
    <>
      <Win title="Sign in to Acme" meta="acme.app/login" className="absolute left-0 top-0 h-[560px] w-[520px]">
        <div className="px-8 pt-8">
          <div className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-(--tone)/10 text-[13.5px] text-(--ink)"><Google />Continue with Google</div>
          <div className="mt-2 flex h-10 items-center justify-center gap-2 rounded-[8px] border border-(--tone)/10 text-[13.5px] text-(--ink)"><FingerScan size={16} color="currentColor" />Sign in with a passkey</div>
          <div className="mt-2 flex h-10 items-center justify-center gap-2 rounded-[8px] border border-(--tone)/10 text-[13.5px] text-(--ink)"><Buildings size={16} color="currentColor" />Continue with your company</div>
          <div className="my-5 flex items-center gap-3 text-[12px] text-(--faint)"><i className="h-px flex-1 bg-(--line)" />or<i className="h-px flex-1 bg-(--line)" /></div>
          <p className="m-0 text-[12.5px] text-(--soft)">Email</p>
          <div className="mt-1.5 flex h-10 items-center rounded-[8px] border border-[#3b5bc8]/50 px-3 text-[13.5px] text-(--ink)">ada@acme.io</div>
          <div className="mt-4 flex h-10 items-center justify-center rounded-[8px] bg-[#1c1d1f] text-[13.5px] text-[#ffffff]">Email me a code</div>
        </div>
      </Win>
      <Win title={<><Sms size={15} color="#3b5bc8" variant="TwoTone" />Your code</>} meta="ada@acme.io" className={`absolute right-0 top-[190px] w-[330px] ${LIFT}`}>
        <div className="flex justify-center gap-2 px-4 py-5">{"481906".split("").map((d, i) => <span key={i} className={`${mono} grid h-11 w-9 place-items-center rounded-[8px] border border-(--tone)/10 text-[18px] text-(--ink)`}>{d}</span>)}</div>
        <p className="m-0 px-4 pb-4 text-center text-[12px] text-(--soft)">Works in in-app browsers and on another device.</p>
      </Win>
    </>
  );
}
function OneAccountTile() {
  return (
    <Win title="Ada Obi" meta="one account">
      <Row lead={<Google />} name="Google" note="linked Mar 2" />
      <Row lead={<FingerScan size={16} color="var(--soft)" />} name="Passkey · MacBook" note="linked today" />
      <Row lead={<Lock1 size={16} color="var(--soft)" />} name="Password" note="checked against breached lists" />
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
      <Win title={<><Timer1 size={15} color="#3b5bc8" />Session</>} meta="Ada · Chrome on macOS" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="px-5 pt-6">
          <p className={`${mono} m-0 text-[11px] text-(--faint)`}>access token · 15 min</p>
          <div className="mt-2 flex gap-1">{Array.from({ length: 8 }, (_, i) => <i key={i} className="h-2 flex-1 rounded-full" style={{ background: i < 5 ? "#3b5bc8" : "var(--cell)", opacity: 0.35 + i * 0.08 }} />)}</div>
          <p className={`${mono} m-0 mt-6 text-[11px] text-(--faint)`}>refresh token · session ends after 30 days unused</p>
          <div className="mt-2 h-2 rounded-full bg-(--cell)"><i className="block h-2 w-[22%] rounded-full bg-[#2c8a54]" /></div>
        </div>
        <div className="mt-6 border-t border-(--tone)/[0.06]">
          <Row name="Renewed quietly" note="before the old token ran out" tag="09:41" tone="ok" />
          <Row name="One refresh for all tabs" note="shared by the client" tag="3 tabs" tone="info" />
          <Row name="Each refresh token works once" note="used again means copied" tag="one use" tone="dim" />
        </div>
      </Win>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />Refresh token reused</>} className={`absolute right-0 top-[250px] w-[310px] ${LIFT}`}>
        <Row name="Session ended" note="every token in it stopped" tag="ended" tone="stop" />
        <Row name="auth webhook sent" note="session.reuse_detected" tag="told you" tone="info" />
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
      <Row name="Sessions per person" right={<span className="text-[12.5px] text-(--ink)">5</span>} />
      <Row name="Access token life" right={<span className="text-[12.5px] text-(--ink)">15 min</span>} />
    </Win>
  );
}

function ClaimsStage() {
  return (
    <>
      <Win title="Access token" meta="decoded" className="absolute left-0 top-0 h-[560px] w-[540px]">
        <Code className="px-5 py-4 text-[12.5px] leading-[1.85]">{`{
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
      <Win title={<><ShieldTick size={15} color="#3b5bc8" variant="TwoTone" />refunds · create</>} className={`absolute right-0 top-[190px] w-[330px] ${LIFT}`}>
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
      {["tables", "buckets", "channels", "flows", "routes"].map((t) => <Row key={t} name={t} tag="auth.*" tone="info" />)}
    </Win>
  );
}
function MachinesTile() {
  return (
    <Win title={<><Key size={15} color="#b5781c" />Machine identities</>}>
      <Row lead={<Avatar s="AI" hue="rgb(124 58 237/0.12)" ink="#7c3aed" />} name="support-agent" note="own roles, scoped keys" tag="machine" tone="violet" />
      <Row lead={<Avatar s="NJ" hue="var(--cell)" ink="var(--soft)" />} name="nightly-report" note="audit log says a machine did it" tag="machine" tone="violet" />
    </Win>
  );
}

function OrgStage() {
  return (
    <>
      <Win title={<><Buildings size={15} color="#2c8a54" variant="TwoTone" />Acme Ltd</>} meta="organization" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <Row lead={<Avatar s="AO" />} name="Ada Obi" note="ada@acme.io" tag="admin" tone="info" />
        <Row lead={<Avatar s="TB" hue="rgb(44 138 84/0.12)" ink="#2c8a54" />} name="Tunde Bello" note="Finance team" tag="member" tone="dim" />
        <Row lead={<Avatar s="KL" hue="rgb(124 58 237/0.12)" ink="#7c3aed" />} name="Kemi Lawal" note="joined from acme.io" tag="member" tone="dim" />
        <Row lead={<Avatar s="?" hue="var(--cell)" ink="var(--soft)" />} name="musa@partner.ng" note="invited by Ada" tag="invited" tone="wait" />
        <div className="m-4 rounded-[10px] bg-(--panel-2) p-4">
          <p className="m-0 text-[12.5px] text-(--soft)">Verified domain</p>
          <p className={`${mono} m-0 mt-1 text-[13px] text-(--ink)`}>acme.io · anyone confirmed here may join</p>
        </div>
      </Win>
      <Win title="Company login" meta="Okta · SAML" className={`absolute right-0 top-[230px] w-[310px] ${LIFT}`}>
        <Row name="kemi@acme.io" note="sent to Acme's login" tag="SSO" tone="info" />
        <Row name="Role from groups" note="Engineering → member" tag="mapped" tone="ok" />
        <Row name="Required for acme.io" right={<Switch on />} />
      </Win>
    </>
  );
}
function ProvidersTile() {
  return (
    <Win title="Identity providers">
      <div className="flex flex-wrap gap-1.5 px-4 py-4">{["Okta", "Entra ID", "Google Workspace", "SAML", "OpenID Connect"].map((p) => <span key={p} className="rounded-[6px] bg-(--panel-2) px-2 py-1 text-[12px] text-(--ink)">{p}</span>)}</div>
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
    ["Bot check", "before an account exists", "passed"], ["Sign-up limited to domains", "acme.io, partner.ng", "on"], ["Lockout", "after repeated failures", "armed"],
    ["New device email", "sent to the account owner", "sent"], ["Second step", "authenticator app", "required"],
  ];
  return (
    <>
      <Win title={<><ShieldTick size={15} color="#2c8a54" variant="TwoTone" />A sign-in, step by step</>} className="absolute left-0 top-0 h-[560px] w-[560px]">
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
    <Win title={<><Profile2User size={15} color="#3b5bc8" variant="TwoTone" />Users</>} meta="production">
      <Row name="Export everything about a person" note="when they ask" />
      <Row name="Erase, with a record" note="proof that you did" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Ways in", strong: "Every way in, one account at the end.", rest: "Passwords, emailed codes, links, passkeys, social and company login, and guests who upgrade later.", stage: () => <MethodsStage />, tiles: [["Many ways, one person.", "Each method is linked to the same user.", () => <OneAccountTile />], ["Guests before sign-up.", "Upgraded later without losing anything.", () => <GuestTile />]] },
  { nav: "Sessions", strong: "Sessions you don't manage.", rest: "Short access tokens, refresh tokens that work once, renewed quietly across tabs. A copied token ends the session.", stage: () => <SessionStage />, tiles: [["See every device.", "End a session from Studio or the app.", () => <DevicesTile />], ["Your limits.", "Token life and sessions per person.", () => <CapTile />]] },
  { nav: "Tokens", strong: "Your rules know who's calling.", rest: "The access token carries id, roles, permissions, organization and second-step status, and every rule can read them.", stage: () => <ClaimsStage />, tiles: [["One set of facts, every rule.", "Tables, files, channels, flows, routes.", () => <EverywhereTile />], ["Not every caller is a person.", "Services and agents get identities too.", () => <MachinesTile />]] },
  { nav: "Organizations", strong: "Built for apps that sell to companies.", rest: "Organizations with roles, teams, invitations and verified domains, and company login each one can require.", stage: () => <OrgStage />, tiles: [["Any identity provider.", "Okta, Entra ID, Google Workspace and more.", () => <ProvidersTile />], ["Teams inside.", "Group people the way the company does.", () => <TeamsTile />]] },
  { nav: "Protection", strong: "Protection, in the order a sign-in meets it.", rest: "Bot checks and domain limits before sign-up, lockout and new-device mail at the door, a second step after.", stage: () => <ProtectStage />, tiles: [["Second steps.", "Apps, emailed codes, backup codes.", () => <TwoStepTile />], ["People, handled properly.", "Export and erase on request.", () => <PeopleTile />]] },
];

export default function AuthenticationPage() {
  return (
    <Shell title="Authentication: Passkeys, SSO, MFA and Organizations | Pawabase" description="Sign-in for your app or API: email, codes, links, passkeys, social and company login, two-step verification, organizations, roles and sessions, tied to your data and rules.">
      <Tour name="Authentication" title="Know who's asking, without building sign-in." rest="Pawabase signs people in, keeps them signed in, and tells every rule who they are." docs="/auth/overview" chapters={CHAPTERS} />
    </Shell>
  );
}
