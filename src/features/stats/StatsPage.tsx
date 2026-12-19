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

function StatCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-lg flex-col gap-3 justify-between rounded bg-card px-3 py-3">
      <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.1em] text-cream/80"><span>{label}</span></div>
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
    <div className="mx-auto max-w-4xl px-4 pt-6 gap-5 flex flex-col">
      <PageTitle>Statistic</PageTitle>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="Total Focus Time"><Big>{SUMMARY.hours}</Big><Unit>Hours</Unit><Big>{SUMMARY.minutes}</Big><Unit>Minute</Unit></StatCard>
          <StatCard label="Total Sessions"><Big>{SUMMARY.completed}</Big><Unit>Times</Unit></StatCard>
          {/* <StatCard label="Fail Focus" icon={<XCircle size={17} />}><Big>{SUMMARY.failFocus}</Big><Unit>Focus</Unit></StatCard> */}
          <StatCard label="Total Focus"><Big>{SUMMARY.accrual.toLocaleString()}</Big><Unit>Focus</Unit></StatCard>
        </div>

        <div className="grid grid-cols-[2.04fr_1fr] gap-3">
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

          <Panel title="Indicator Usage">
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

        <Panel title="Recent Focus Sessions">
          <table className="w-full whitespace-nowrap text-left text-[13.5px]">
            <thead>
              <tr className="bg-inset/70 text-[11px] font-semibold uppercase tracking-[0.1em] text-cream/80">
                {["Session Name", "Timestamp", "Duration", "Indicator", "Yield", "Status"].map((h, i) => <th key={h} className={cn("px-2.5 py-2.5 font-semibold", i === 6 && "text-right")}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {RECENT.map((r, i) => (
                <tr key={i} className="h-[33px]">
                  <td className="px-2.5">{r.name}</td><td className="px-2.5 font-medium">{r.timestamp}</td><td className="px-2.5">{r.duration}</td>
                  <td className="px-2.5 text-cream/85">{r.indicator}</td>
                  <td className={`px-2.5 font-medium ${r.yield !== null && r.yield < 0 ? "text-danger" : "text-cream"}`}>
                    {r.yield === null ? "–" : r.yield < 0 ? `-${Math.abs(r.yield)} Focus` : `+${r.yield} Focus`}
                  </td>
                  <td className="px-2.5 text-right"><span className={cn("rounded-sm px-2.5 py-1 text-[13px] font-medium", r.state === "Completed" ? "bg-raised/60 text-accent" : "bg-danger/15 text-danger")}>{r.state}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </div>
  );
}
