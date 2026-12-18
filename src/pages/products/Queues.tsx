import { Calendar, Notification, Refresh2, TaskSquare, Warning2 } from "iconsax-react";

import { Shell } from "@/components/dev/Shell";
import { Btn, Code, LIFT, Row, Switch, Tour, Win, mono, type Chapter } from "@/components/products/Tour";

/* Queues: four chapters in the Platform layout. Jobs and times in the pictures are example data. */

function JobsStage() {
  return (
    <>
      <Win title={<><TaskSquare size={15} color="#b5591c" variant="TwoTone" />Background jobs</>} meta="production" className="absolute left-0 top-0 h-[560px] w-[600px]">
        {([["build_monthly_report", "started by checkout · 2 s ago", "running", "wait"], ["send_welcome", "after 10 min · 08:41", "waiting", "info"], ["resize_avatar", "0.8 s", "done", "ok"], ["sync_partner_stock", "4.1 s", "done", "ok"], ["notify_seller", "attempt 2 of 5", "retrying", "wait"], ["export_orders_csv", "12.3 s", "done", "ok"]] as const).map(([n, note, t, tone]) => (
          <Row key={n} name={<span className={mono}>{n}</span>} note={note} tag={t} tone={tone} />
        ))}
      </Win>
      <Win title="POST /checkout" meta="answered in 84 ms" className={`absolute right-0 top-[250px] w-[300px] ${LIFT}`}>
        <Code className="px-4 py-3">{`queue.flow(flow: "build_monthly_report")
return 202 { queued: true }`}</Code>
      </Win>
    </>
  );
}
function NoWorkerTile() {
  return (
    <Win title="Workers">
      <Row name="No queue to set up" tag="none" tone="dim" />
      <Row name="No worker to deploy" note="Pawabase runs them" tag="none" tone="dim" />
    </Win>
  );
}
function DelayTile() {
  return (
    <Win title="Later" meta="send_welcome">
      <Row name="Start in 10 minutes" note="one step in any flow" tag="delayed" tone="info" />
    </Win>
  );
}

function RetryStage() {
  const tries: [string, number, string][] = [["1", 8, "503"], ["2", 22, "503"], ["3", 48, "timeout"], ["4", 92, "200"]];
  return (
    <>
      <Win title={<><Refresh2 size={15} color="#b5591c" />notify_seller</>} meta="attempts" className="absolute left-0 top-0 h-[560px] w-[580px]">
        <div className="flex h-[230px] items-end gap-6 px-8 pb-4 pt-8">
          {tries.map(([n, h, r]) => (
            <div key={n} className="flex flex-1 flex-col items-center gap-2">
              <span className={`${mono} text-[11px] ${r === "200" ? "text-[#2c8a54]" : "text-[#cf4141]"}`}>{r}</span>
              <span className="w-full rounded-t-[6px]" style={{ height: h * 1.6, background: r === "200" ? "rgb(44 138 84/0.35)" : "rgb(181 89 28/0.22)" }} />
              <span className={`${mono} text-[11px] text-(--faint)`}>#{n}</span>
            </div>
          ))}
        </div>
        <p className="m-0 border-t border-(--tone)/[0.06] px-4 py-3 text-[12.5px] text-(--soft)">Each wait is longer than the last, so a struggling service gets room to recover.</p>
        <Row name="Attempt 4" note="succeeded after 2 min 50 s" tag="done" tone="ok" />
      </Win>
      <Win title="Restarted mid-way" className={`absolute right-0 top-[260px] w-[290px] ${LIFT}`}>
        <Row name="Retries survive restarts" note="the schedule of attempts is kept" tag="kept" tone="ok" />
      </Win>
    </>
  );
}
function HistoryTile() {
  return (
    <Win title="Run history">
      <Row name="Every attempt, with its error" note="503 · 503 · timeout · 200" />
    </Win>
  );
}
function AttemptsTile() {
  return (
    <Win title="Policy">
      <Row name="Attempts" right={<span className="text-[12.5px] text-(--ink)">5</span>} />
      <Row name="Waits" right={<span className="text-[12.5px] text-(--ink)">growing</span>} />
    </Win>
  );
}

function FailedStage() {
  return (
    <>
      <Win title={<><Warning2 size={15} color="#cf4141" variant="Bold" />Failed jobs</>} meta="3" className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name={<span className={mono}>sync_partner_stock</span>} note="401 · partner key expired" tag="5 attempts" tone="stop" />
        <Row name={<span className={mono}>sync_partner_stock</span>} note="401 · partner key expired" tag="5 attempts" tone="stop" />
        <Row name={<span className={mono}>send_invoice</span>} note="template 'invoice' not found" tag="5 attempts" tone="stop" />
        <div className="flex gap-2 px-4 py-4"><Btn dark>Run again · 2 with this error</Btn><Btn>Open run</Btn></div>
      </Win>
      <Win title={<><Notification size={15} color="#b5781c" />Alarm</>} meta="failed jobs" className={`absolute right-0 top-[260px] w-[300px] ${LIFT}`}>
        <Row name="Failed jobs above 0" note="emailed Ada and Tunde" tag="firing" tone="wait" />
      </Win>
    </>
  );
}
function NotLostTile() {
  return (
    <Win title="Out of attempts">
      <Row name="Kept in the failed list" note="with the reason" tag="kept" tone="info" />
    </Win>
  );
}
function BulkTile() {
  return (
    <Win title="Fixed the key">
      <Row name="Ran 2 jobs again" note="same error, one click" tag="done" tone="ok" />
    </Win>
  );
}

function ScheduleStage() {
  return (
    <>
      <Win title={<><Calendar size={15} color="#2c8a54" variant="TwoTone" />Schedules</>} className="absolute left-0 top-0 h-[560px] w-[600px]">
        <Row name="nightly_report" note={<span className={mono}>0 1 * * *  ·  Africa/Lagos</span>} tag="next 01:00" tone="info" />
        <Row name="sync_partner_stock" note={<span className={mono}>every 5 minutes</span>} tag="next 09:45" tone="info" />
        <Row name="month_end_invoices" note={<span className={mono}>0 6 1 * *  ·  Africa/Lagos</span>} tag="next Jan 1" tone="info" />
        <div className="flex gap-2 px-4 py-4"><Btn dark>Run now</Btn><Btn>Edit</Btn></div>
      </Win>
      <Win title="nightly_report" meta="options" className={`absolute right-0 top-[230px] w-[290px] ${LIFT}`}>
        <Row name="Skip if still running" right={<Switch on />} />
        <Row name="Catch up a missed run" right={<Switch on />} />
      </Win>
    </>
  );
}
function TzTile() {
  return (
    <Win title="Your time zone">
      <Row name={<span className={mono}>0 1 * * *</span>} note="01:00 in Lagos, not UTC" />
    </Win>
  );
}
function RunNowTile() {
  return (
    <Win title="Try it">
      <Row name="Run a schedule by hand" note="from Studio" tag="manual" tone="info" />
    </Win>
  );
}

const CHAPTERS: Chapter[] = [
  { nav: "Background jobs", strong: "Work that happens after the request.", rest: "Hand slow work to a background job, answer at once, and let Pawabase run it.", stage: () => <JobsStage />, tiles: [["Nothing to run.", "No queue, no workers of your own.", () => <NoWorkerTile />], ["Now or later.", "Start a job after a delay.", () => <DelayTile />]] },
  { nav: "Retries", strong: "Retries that give a service room.", rest: "Each failure waits a little longer before the next try, and retries survive restarts.", stage: () => <RetryStage />, tiles: [["Every attempt recorded.", "With the error it hit.", () => <HistoryTile />], ["Your limits.", "How many attempts.", () => <AttemptsTile />]] },
  { nav: "Failed jobs", strong: "Nothing fails quietly.", rest: "A job out of attempts waits in the failed list with its reason. Fix the cause and run it again.", stage: () => <FailedStage />, tiles: [["Kept, not lost.", "With the reason it failed.", () => <NotLostTile />], ["Again, in one go.", "Every job with the same error.", () => <BulkTile />]] },
  { nav: "Schedules", strong: "Work that starts on its own.", rest: "Cron or an interval in your time zone, with no overlap and a catch-up for a missed run.", stage: () => <ScheduleStage />, tiles: [["Your clock.", "Each schedule has its time zone.", () => <TzTile />], ["Run it now.", "Try a schedule from Studio.", () => <RunNowTile />]] },
];

export default function QueuesPage() {
  return (
    <Shell title="Queues: Background Jobs, Retries and Schedules | Pawabase" description="Background jobs from any flow, retries with growing waits, a failed list you can run again, and schedules in your time zone.">
      <Tour name="Queues" title="Work that happens after the request." rest="Background jobs, retries, a failed list and schedules, with no workers of your own." docs="/automation/jobs" chapters={CHAPTERS} />
    </Shell>
  );
}
