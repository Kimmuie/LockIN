import { CheckCircle2, Timer, XCircle, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis } from "recharts";
import { PageTitle } from "@/components/ui/PageTitle";
import { cn } from "@/lib/cn";
import { RECENT, SUMMARY, USAGE, WEEKLY_HOURS } from "./mockStats";

const ACCENT = "#f6e0a0";

function Panel({ title, aside, children, className }: { title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded bg-card p-[18px]", className)}>
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="font-display text-[19px] font-medium">{title}</h2>
        {aside && <span className="text-[15px] font-medium text-muted">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

function StatCard({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-[92px] flex-col justify-between rounded bg-card px-[11px] py-[11px]">
      <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.1em] text-cream/80"><span>{label}</span><span className="text-accent">{icon}</span></div>
      <div>{children}</div>
    </div>
  );
}

const Big = ({ children }: { children: ReactNode }) => <span className="font-display text-[26px] font-medium leading-none">{children}</span>;
const Unit = ({ children }: { children: ReactNode }) => <span className="mx-1 text-[12px] font-medium text-muted">{children}</span>;

export function StatsPage() {
  const total = USAGE.reduce((n, u) => n + u.sessions, 0);
  const maxHours = Math.max(...WEEKLY_HOURS.map((d) => d.hours));

  return (
    <div className="mx-auto max-w-[910px] px-4 pt-[26px]">
      <PageTitle>Statistic</PageTitle>
      <div className="mt-[26px] grid grid-cols-4 gap-[11px]">
        <StatCard label="Total Focus Time" icon={<Timer size={17} />}><Big>{SUMMARY.hours}</Big><Unit>Hours</Unit><Big>{SUMMARY.minutes}</Big><Unit>Minute</Unit></StatCard>
        <StatCard label="Sessions Completed" icon={<CheckCircle2 size={17} />}><Big>{SUMMARY.completed}</Big><Unit>Times</Unit></StatCard>
        <StatCard label="Fail Focus" icon={<XCircle size={17} />}><Big>{SUMMARY.failFocus}</Big><Unit>Focus</Unit><p className="mt-1.5 text-[12px] text-muted">Interrupted: <span className="text-cream">{SUMMARY.interruptedRuns} Runs</span></p></StatCard>
        <StatCard label="Focus Accrual" icon={<Zap size={17} />}><Big>{SUMMARY.accrual.toLocaleString()}</Big><Unit>Focus</Unit><p className="mt-1.5 text-[12px] text-muted">Spent in Shop: <span className="text-cream">{SUMMARY.spentInShop.toLocaleString()} Focus</span></p></StatCard>
      </div>

      <div className="mt-[18px] grid grid-cols-[1.45fr_1fr] gap-[11px]">
        <Panel title="Weekly Focus Distribution">
          <div className="h-[212px]" role="img" aria-label="Weekly focus hours by day">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_HOURS} margin={{ top: 22, right: 4, bottom: 0, left: 4 }} barCategoryGap="12%">
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#b8b2a0", fontSize: 13 }} />
                <Bar dataKey="hours" radius={[2, 2, 0, 0]} isAnimationActive={false}>
                  {WEEKLY_HOURS.map((d) => <Cell key={d.day} fill={d.hours === maxHours ? ACCENT : "#2c2c2c"} />)}
                  <LabelList dataKey="hours" position="top" content={({ x, y, width, value }) => Number(value) === maxHours
                    ? <text x={Number(x) + Number(width) / 2} y={Number(y) - 8} fill={ACCENT} fontSize="12" fontWeight="600" textAnchor="middle">{`${value}h`}</text> : null} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Indicator Usage" aside={`${total} Total`}>
          <ul className="space-y-[18px]">
            {USAGE.map((u, i) => (
              <li key={u.name}>
                <div className="mb-1.5 flex justify-between text-[13px]"><span>{u.name}</span><span className="text-muted">{u.sessions} sessions ({total ? Math.round((u.sessions / total) * 100) : 0}%)</span></div>
                <div className="h-1.5 rounded-sm bg-inset"><div className={cn("h-full rounded-sm", i === 0 ? "bg-accent" : "bg-raised")} style={{ width: `${total ? (u.sessions / total) * 100 : 0}%` }} /></div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Recent Focus Sessions" className="mt-[18px]">
        <table className="w-full whitespace-nowrap text-left text-[13.5px]">
          <thead>
            <tr className="bg-inset/70 text-[11px] font-semibold uppercase tracking-[0.1em] text-cream/80">
              {["Session Name", "Timestamp", "Duration", "Equipped Indicator", "Yield", "Fail Focus", "Session State"].map((h, i) => <th key={h} className={cn("px-2.5 py-2.5 font-semibold", i === 6 && "text-right")}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {RECENT.map((r, i) => (
              <tr key={i} className="h-[33px]">
                <td className="px-2.5">{r.name}</td><td className="px-2.5 font-medium">{r.timestamp}</td><td className="px-2.5">{r.duration}</td>
                <td className="px-2.5 text-cream/85">{r.indicator}</td>
                <td className="px-2.5 font-medium">{r.yield === null ? "–" : `+${r.yield} Focus`}</td>
                <td className="px-2.5 font-medium text-danger">{r.failPenalty === null ? <span className="text-cream">–</span> : `-${r.failPenalty} Focus`}</td>
                <td className="px-2.5 text-right"><span className={cn("rounded-sm px-2.5 py-1 text-[13px] font-medium", r.state === "Completed" ? "bg-raised/60 text-accent" : "bg-danger/15 text-danger")}>{r.state}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
