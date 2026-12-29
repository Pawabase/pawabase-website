import { ArrowRight2, Calendar, Code1, Data, DocumentText, FingerScan, FolderOpen, Global, Key, ShieldTick, Sms, Timer1, User } from "iconsax-react";
import type { ReactNode } from "react";

import { DOCS, SIGN_UP } from "@/lib/links";

/*
 * The top of the home page: the words on the left, and on the right two staggered columns of Pawabase's parts,
 * each fading at its foot, framed like the Connect section's screens. Numbers and names are example data.
 */

const BLUE = "var(--blue)";

/* the same framed screen as the Connect section, with its name on a top line */
const Screen = ({ title, note, h, children }: { title: string; note: string; h: number; children: ReactNode }) => (
  <div className="shrink-0 rounded-[14px] border border-(--line) p-2 mask-b-from-76% mask-b-to-100%" style={{ height: h }}>
    <div className="h-full overflow-hidden rounded-[8px] border border-(--line) bg-(--screen)">
      <div className="flex h-10 items-center justify-between border-b border-(--line) px-4 text-[12.5px]"><span className="font-medium text-(--ink)">{title}</span><span className="text-(--soft)">{note}</span></div>
      {children}
    </div>
  </div>
);
const Row = ({ icon, name, note, end }: { icon?: ReactNode; name: ReactNode; note?: ReactNode; end?: ReactNode }) => (
  <div className="flex h-[46px] items-center gap-3 border-b border-(--line) px-4">
    {icon}<span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-(--ink)">{name}</span>
    {note && <span className="shrink-0 text-[12.5px] text-(--soft)">{note}</span>}{end}
  </div>
);
const icon = (Ic: typeof Data) => <Ic size={17} color={BLUE} variant="Bold" className="shrink-0" />;
const dot = <i className="mx-[5px] size-[7px] shrink-0 rounded-full bg-(--t-ok)" />;
const Switch = ({ on }: { on?: boolean }) => <span className="flex h-[18px] w-8 shrink-0 items-center rounded-full px-[3px]" style={{ background: on ? BLUE : "var(--off)", justifyContent: on ? "flex-end" : "flex-start" }}><i className="size-3 rounded-full bg-white" /></span>;
const logo = (src: string, white = false, size = 18) => <img src={src} alt="" width={size} height={size} className={`shrink-0 object-contain ${white ? "brightness-0 invert in-data-[theme=light]:invert-0" : ""}`} style={{ width: size, height: size }} />;

function Pieces() {
  return (
    <>
      {/* one more, high up and faint, so the side above the words is not empty */}
      <div className="absolute right-[748px] top-[44px] flex w-[342px] flex-col opacity-30 in-data-[theme=light]:opacity-50 max-[1359px]:hidden" aria-hidden="true">
        <Screen title="Mail" note="Templates" h={224}>
          <Row icon={icon(Sms)} name="Confirm your email" note="Sent" />
          <Row icon={icon(Sms)} name="Reset your password" note="Sent" />
          <Row icon={icon(Sms)} name="Your receipt" note="Sent" />
        </Screen>
      </div>
      <div className="absolute right-0 top-0 flex w-[724px] gap-4 pr-6 mask-l-from-88% mask-l-to-100% max-xl:hidden" aria-hidden="true">
        <div className="flex w-[342px] flex-col gap-4 pt-8">
          <Screen title="orders" note="Database" h={224}>
            <Row icon={icon(User)} name="Ada Okafor" note="₦42,500" />
            <Row icon={icon(User)} name="Tunde Bello" note="₦18,000" />
            <Row icon={icon(User)} name="Zainab Musa" note="₦7,200" />
            <Row icon={icon(User)} name="Chidi Eze" note="₦96,400" />
            <Row icon={icon(User)} name="Amara Obi" note="₦12,000" />
          </Screen>
          <Screen title="Sign-in" note="Auth" h={224}>
            <Row icon={logo("/brand/auth/google.svg")} name="Google" end={<Switch on />} />
            <Row icon={logo("/brand/auth/github.svg", true)} name="GitHub" end={<Switch on />} />
            <Row icon={logo("/brand/auth/apple.svg", true)} name="Apple" end={<Switch on />} />
            <Row icon={<FingerScan size={18} color="var(--ink)" />} name="Passkeys" end={<Switch on />} />
          </Screen>
          <Screen title="Files" note="Storage" h={224}>
            <Row icon={icon(FolderOpen)} name="menu.pdf" note="1.4 MB" />
            <Row icon={icon(FolderOpen)} name="cake.jpg" note="212 KB" />
            <Row icon={icon(FolderOpen)} name="receipt-1048.pdf" note="48 KB" />
          </Screen>
        </div>
        {/* half a card lower than its neighbour, so the two columns never pair up */}
        <div className="flex w-[342px] flex-col gap-4 pt-[152px]">
          <Screen title="API security" note="Protection" h={224}>
            <Row icon={icon(ShieldTick)} name="Access policies" note="Tables, files, live" />
            <Row icon={icon(Key)} name="API keys" note="Publishable, secret" />
            <Row icon={icon(Timer1)} name="Rate limits" note="Per minute" />
            <Row icon={icon(DocumentText)} name="Audit log" note="Every change" />
          </Screen>
          <Screen title="Realtime" note="Live" h={224}>
            <Row icon={dot} name="Live changes" note="orders" />
            <Row icon={dot} name="Channels" note="kitchen" />
            <Row icon={dot} name="Presence" note="3 online" />
            <Row icon={dot} name="Order #1049 added" note="now" />
          </Screen>
          <Screen title="send_receipt" note="Function" h={224}>
            <Row icon={icon(Global)} name="When your app calls it" note="POST" />
            <Row icon={icon(Data)} name="When a row is added" note="orders" />
            <Row icon={icon(Calendar)} name="By the clock" note="Mondays" />
            <Row icon={icon(Code1)} name="When someone signs up" />
          </Screen>
        </div>
      </div>
    </>
  );
}

export function HeroStack() {
  return (
      <div className="relative mx-auto h-[760px] w-full max-w-[1680px] overflow-hidden max-xl:h-auto">
        <Pieces />
        <div className="relative flex h-full w-[860px] flex-col justify-end px-[clamp(24px,5.5vw,96px)] pb-20 max-xl:w-full max-xl:py-16">
          <h1 className="animate-hero-in m-0 text-[clamp(38px,3.95vw,76px)] font-[420] leading-[1.04] tracking-[-0.045em] text-(--ink) max-lg:text-[38px]"><span className="whitespace-nowrap max-sm:whitespace-normal">Build on a backend</span><br /><span className="whitespace-nowrap max-sm:whitespace-normal">that is already complete</span></h1>
          <p className="m-0 mt-6 max-w-[min(720px,44vw)] max-xl:max-w-[640px] text-[clamp(17px,1.35vw,23px)] leading-[1.6] text-(--soft)">
            Everything your app needs, in one place that's simple to run and yours to keep.
          </p>
          <div className="mt-8 flex gap-3">
            <a href={SIGN_UP} className="flex h-10 items-center rounded-lg bg-(--key) px-4 text-[13.5px] font-medium text-(--key-ink) no-underline">Start free</a>
            <a href={DOCS} className="flex h-10 items-center gap-1.5 rounded-lg border border-(--line) bg-(--page) px-4 text-[13.5px] text-(--ink) no-underline">Read the docs <ArrowRight2 size={13} color="currentColor" /></a>
          </div>
        </div>
      </div>
  );
}
