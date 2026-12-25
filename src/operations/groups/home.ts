import { op } from "../registry.ts";
import type { LucaOperation } from "../registry.ts";

export const homeOperations: readonly LucaOperation[] = [
  op({
    id: "home.stats",
    title: "Read the Home numbers",
    // The booked calls name their leads.
    untrustedContent: true,
    description:
      "Read leads answered, calls booked, handoffs, and median first reply for one window in the coach's timezone, in 2-hour or 1-day buckets that add up to the totals. last_7_days also returns the seven days before it. since_live starts at Go live and trial at the trial's start; a window that has not started answers zero totals and no buckets. bookedLeads names up to three leads who booked.",
  }),
];
