import { op } from "../registry.ts";
import type { LucaOperation } from "../registry.ts";

export const inboxOperations: readonly LucaOperation[] = [
  op({
    id: "inbox.summary",
    title: "Summarize what waits for the coach",
    description:
      "Count everything waiting for the coach by why it waits (money, urgent, not_sure, outside_24h, new_lead, ask_first), with the first few items: the lead, their latest message, and Luca's draft. Urgent items come first, then the longest waiting. Leads Luca stopped answering because the trial ended, the replies ran out, or a payment failed count as new_lead with no draft.",
  }),
];
