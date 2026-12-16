/**
 * ⚠ Placeholder numbers copied from the design. Phase 5 replaces this module with a Rust/SQLite query
 * (`get_statistics`). Keep the shapes below as the contract for that command.
 */
export interface SessionRow {
  name: string;
  timestamp: string;
  duration: string;
  indicator: string;
  yield: number | null;
  failPenalty: number | null;
  state: "Completed" | "Interrupted";
}

export const SUMMARY = { hours: 142, minutes: 30, completed: 184, failFocus: 120, interruptedRuns: 7, accrual: 3850, spentInShop: 2430 };

export const WEEKLY_HOURS = [
  { day: "Mon", hours: 4.9 }, { day: "Tue", hours: 6.8 }, { day: "Wed", hours: 4.1 }, { day: "Thu", hours: 7.0 },
  { day: "Fri", hours: 7.1 }, { day: "Sat", hours: 2.5 }, { day: "Sun", hours: 2.1 },
];

export const USAGE = [
  { name: "Pop Circle", sessions: 68 }, { name: "Stamina Bar", sessions: 52 }, { name: "Cursor Follower", sessions: 34 },
  { name: "Focus Garden", sessions: 30 }, { name: "Others", sessions: 0 },
];

export const RECENT: SessionRow[] = [
  { name: "-", timestamp: "Today, 15:45", duration: "45m 00s", indicator: "Pop Circle", yield: 60, failPenalty: null, state: "Completed" },
  { name: "-", timestamp: "Today, 11:20", duration: "60m 00s", indicator: "Stamina Bar", yield: 85, failPenalty: null, state: "Completed" },
  { name: "Sprint: Bug Triage", timestamp: "Yesterday, 19:10", duration: "25m 00s", indicator: "Cursor Follower", yield: 30, failPenalty: null, state: "Completed" },
  { name: "Code Review & Refactor", timestamp: "Yesterday, 14:00", duration: "45m 00s", indicator: "Focus Garden", yield: 60, failPenalty: null, state: "Completed" },
  { name: "API Integration", timestamp: "May 14, 09:30", duration: "18m 12s", indicator: "Pop Circle", yield: null, failPenalty: 25, state: "Interrupted" },
];
