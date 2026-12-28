import { useId } from "react";
import { FingerScan } from "iconsax-react";

/*
 * A phone with an app's sign-in screen on it, the way Pawabase would leave it: Google, GitHub or a passkey. It stands
 * face on, and the card it is in cuts it off below the buttons. The app is made up.
 */

const Google = () => (
  <svg viewBox="0 0 24 24" className="size-[17px]" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.6-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2C1.4 8.6 1 10.3 1 12s.4 3.4 1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>
);
const Github = () => <svg viewBox="0 0 24 24" className="size-[17px]" fill="var(--a-ededef)" aria-hidden="true"><path d="M12 1.5A10.5 10.5 0 0 0 8.7 22c.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.3-3.5-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" /></svg>;

const way = "flex h-[42px] items-center justify-center gap-2.5 rounded-[12px] border border-(--a-262b3c) bg-(--a-12151f) text-[13px] text-(--a-ededef)";

export function SignInPhone() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div role="img" aria-label="A phone showing an app's sign-in screen" className="relative h-[588px] w-[284px] shrink-0 rounded-[46px] border border-(--a-4a5272) bg-(--a-05060a) p-[9px] [outline:1px_solid_var(--a-1c2136)] [outline-offset:3px]">
      <i className="absolute -right-[5px] top-[150px] h-[62px] w-[3px] rounded-r-[2px] bg-(--a-3a4160)" /><i className="absolute -left-[5px] top-[128px] h-[36px] w-[3px] rounded-l-[2px] bg-(--a-3a4160)" /><i className="absolute -left-[5px] top-[176px] h-[36px] w-[3px] rounded-l-[2px] bg-(--a-3a4160)" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[37px] bg-(--a-0a0c13)">
        {/* the app's own picture: a planet's edge, lit from above */}
        <svg viewBox="0 0 266 232" className="absolute inset-x-0 top-0 w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a63c4" /><stop offset="0.55" stopColor="#8f78dd" /><stop offset="1" stopColor="#e6dcff" /></linearGradient>
            <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--a-1b2250)" /><stop offset="0.165" stopColor="var(--a-0a0c13)" /></linearGradient>
          </defs>
          <rect width="266" height="180" fill={`url(#${id}s)`} />
          <g className="bn-moon"><circle cx="133" cy="118" r="46" fill="#ffffff" /></g>
          <circle cx="133" cy="428" r="300" fill={`url(#${id}p)`} />
        </svg>
        <div className="relative flex items-center justify-between px-6 pt-[13px] text-[12px] font-medium text-white">
          <span>9:41</span><span className="absolute left-1/2 top-[9px] h-[23px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1.5"><svg viewBox="0 0 16 11" className="h-[10px]" fill="#fff" aria-hidden="true"><rect y="7" width="3" height="4" rx=".8" /><rect x="4.3" y="4.7" width="3" height="6.3" rx=".8" /><rect x="8.6" y="2.3" width="3" height="8.7" rx=".8" /><rect x="12.9" width="3" height="11" rx=".8" /></svg><i className="block h-[11px] w-[21px] rounded-[3.5px] border border-white/60 p-[1.5px]"><i className="block h-full w-[75%] rounded-[1.5px] bg-white" /></i></span>
        </div>
        <div className="relative mt-auto px-[18px] pb-[92px]">
          <p className="m-0 text-center text-[23px] font-[350] leading-none tracking-[-0.03em] text-(--a-ededef)">Welcome to Lumen</p>
          <p className="m-0 mt-2.5 text-center text-[12.5px] text-(--a-8e95a8)">Sign in or make an account</p>
          <div className="mt-6 grid gap-2">
            <div className="grid grid-cols-2 gap-2"><span className={way}><Google />Google</span><span className={way}><Github />GitHub</span></div>
<span className="relative block h-[42px] overflow-hidden rounded-[12px]">
              <span className={`${way} bn-ask`}><FingerScan size={18} color="var(--a-a5c0ff)" variant="TwoTone" />Use a passkey</span>
              <i className="bn-scan absolute inset-y-0 left-0 w-16 bg-[linear-gradient(90deg,transparent,rgb(var(--art-line)/0.28),transparent)]" />
              <span className="bn-in absolute inset-0 flex items-center justify-center gap-2.5 rounded-[12px] bg-(--a-ededef) text-[13px] font-medium text-(--a-08090a)"><svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="var(--a-3559c8)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5l3.3 3.3L13 4.5" /></svg>Signed in as Ada</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
