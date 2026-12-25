import { isJsonObject } from "../../serialization.ts";
import { op } from "../registry.ts";
import type { LucaOperation } from "../registry.ts";

export const campaignsOperations: readonly LucaOperation[] = [
  op({
    id: "campaigns.list",
    title: "List campaigns",
    description:
      "List campaigns with their tags. Query supports limit, cursor, status (or open for every campaign not archived), search, which matches the name or description, tagId, triggerKind, channel, and mediaId (the targeted post). Filters combine.",
  }),
  op({
    id: "campaigns.get",
    title: "Get a campaign",
    description: "Get campaign draft and latest published version.",
  }),
  op({
    id: "campaigns.create",
    title: "Create a campaign",
    description:
      "Create a campaign draft. Body requires name and may include graph.",
  }),
  op({
    id: "campaigns.generate",
    title: "Generate a campaign plan",
    // A POST only so the brief fits in a body. It computes a plan and saves
    // nothing.
    readOnly: true,
    // The API asks draft of a key for a generated plan.
    capability: "draft",
    description:
      'Build a campaign plan from a brief with fixed rules, not an AI model. Nothing is created or published: create the draft from the plan, review it, and publish it yourself. A new brief has to say where leads come from: set body.source, or say it in body.prompt, for example a comment on a post or a DM. A comment campaign also has to name the word people comment in body.prompt, for example comment "GUIDE". If either is missing, Luca answers 400 and says what to add.',
  }),
  op({
    id: "campaigns.draft.update",
    title: "Edit a campaign draft",
    description:
      "Save a campaign draft. Read the campaign with luca_campaigns_get first and send its draft.updatedAt as body.expectedDraftUpdatedAt, so this cannot overwrite an edit made since. Without that field Luca refuses the call with a 428. If the draft has changed since you read it, Luca answers 409: read the campaign again and reapply your change. An archived campaign also refuses the save with a 409; copy it with luca_campaigns_duplicate to keep editing.",
  }),
  op({
    id: "campaigns.enrollments.list",
    title: "List a campaign's enrollments",
    untrustedContent: true,
    description: "List campaign enrollments.",
  }),
  op({
    id: "campaigns.enroll",
    title: "Enroll leads in a campaign",
    openWorld: true,
    confirm: "always",
    // The enrollment's context is execution state pulled out of the lead's replies.
    untrustedContent: true,
    description:
      "Enroll a lead in the latest published campaign version. Triggers the live campaign's automation for that lead. It applies the same checks as luca_campaigns_enroll_batch: created false comes with a reason when the lead opted out (opted_out), is already in a run (already_enrolled), is held by a cooldown (silenced), or can no longer be messaged first on the channel (no_messaging_window). enrollment is then null, or the run under way for already_enrolled. A lead whose run finished starts again.",
  }),
  op({
    id: "campaigns.enrollments.resume",
    title: "Resume an enrollment a safety approval kept paused",
    openWorld: true,
    mutatesExisting: true,
    confirm: "always",
    description:
      "Resume a campaign enrollment that stayed paused after the coach approved a safety review on the lead's reply. Use it once the coach has approved the review and decided the lead is ready for the campaign again. It sends the campaign's next message to the lead. Luca answers 404 when the enrollment does not exist. It answers 409 feature_off while the feature that runs the enrollment is turned off (Campaigns, or Broadcasts for an enrollment a broadcast made); luca_features_list shows which. It answers 409 when the enrollment is not waiting on a safety approval, or when it has already moved on from its wait.",
  }),
  op({
    id: "campaigns.analytics",
    title: "Read a campaign's results",
    description: "Read campaign attribution and performance analytics.",
  }),
  op({
    id: "campaigns.providerCapabilities",
    title: "Check what a campaign's channel supports",
    description: "Evaluate provider capability blockers for a campaign draft.",
  }),
  op({
    id: "campaigns.commentEvents.list",
    title: "List campaign comment events",
    description:
      "List matched, suppressed, blocked, and replayed comment automation events. since and until narrow the list to a time range.",
    // Each event carries verbatim external-commenter text (`body`,
    // `commenterDisplayName`), and the receipt audit alongside it carries the
    // same verbatim text for comments that never became an event, so this
    // read must be framed untrusted even though the campaigns group is not
    // blanket-untrusted.
    untrustedContent: true,
  }),
  op({
    id: "campaigns.simulations.list",
    title: "List a campaign's simulations",
    description: "List persisted campaign simulation runs.",
  }),
  op({
    id: "campaigns.simulations.create",
    title: "Simulate a campaign",
    // A simulation echoes the lead record, event payload and context it ran on, and the drafts a model wrote from them.
    untrustedContent: true,
    description: "Run a persisted dry-run simulation without sending messages.",
  }),
  op({
    id: "campaigns.simulations.get",
    title: "Get a campaign simulation",
    // A simulation echoes the lead record, event payload and context it ran on, and the drafts a model wrote from them.
    untrustedContent: true,
    description: "Get a campaign simulation run with trace.",
  }),
  op({
    id: "campaigns.commentSimulationSuite.run",
    // Stamps the suite's verdict onto the draft by overwriting its graph.
    mutatesExisting: true,
    title: "Run the comment automation suite",
    // Each simulation echoes the lead record, event payload and context it ran on, and the drafts a model wrote from them.
    untrustedContent: true,
    description:
      "Run the Instagram comment-to-DM simulation suite against a campaign and stamp its verdict onto the draft. Any campaign that uses comment automation has to pass it before it can publish, so run this before reaching for publish.",
  }),
  op({
    id: "campaigns.publish",
    title: "Publish a campaign",
    openWorld: true,
    mutatesExisting: true,
    confirm: "always",
    description:
      "Freeze the draft as a new immutable version and point new enrollments at it. Published versions never change. A live campaign reaches real leads through enrollments and through inbound events that match its trigger, such as DMs, comments, story replies, ice breaker taps, ig.me links, and ads. Publish is blocked when the target provider cannot do something the campaign needs, so read the provider capabilities first. Before the coach presses Go live in the SetLuca app, this answers 409 workspace_not_live: say so and send them to finish setup there, rather than retrying.",
  }),
  op({
    id: "campaigns.setStatus",
    title: "Pause or resume a campaign",
    openWorld: true,
    mutatesExisting: true,
    // Resuming restarts the campaign's automatic sends to real leads. Pausing
    // and archiving only stop work, so they need no confirmation.
    confirm: {
      applies: (input) =>
        isJsonObject(input.body) && input.body.status === "published",
      description: "status is published (resuming sends)",
    },
    description:
      "Pause or resume a campaign. Archiving is only available in the SetLuca app, so a connected assistant gets 403 for it. A transition that does not make sense for the campaign's current state is rejected rather than forced through. Before the coach presses Go live in the SetLuca app, resuming to published answers 409 workspace_not_live; pausing still works.",
  }),
  op({
    id: "campaigns.duplicate",
    title: "Duplicate a campaign",
    description:
      "Copy a campaign into a fresh unpublished draft and leave the original alone. Use it to change a live campaign without touching what is currently running.",
  }),
  op({
    id: "campaigns.versions.list",
    title: "List campaign versions",
    description:
      "List a campaign's published version history. Published versions cannot change, so this is the record of what actually ran rather than what the draft says today.",
  }),
  op({
    id: "campaigns.enrollments.timeline",
    title: "Read an enrollment timeline",
    untrustedContent: true,
    description:
      "Read the events one enrollment has recorded: each step it entered, send, failure, and reply, with when it happened. A send step's sendOutcome says whether it sent, failed, was skipped, or is still pending, and why it did not send.",
  }),
  op({
    id: "campaigns.commentEvents.unhide",
    title: "Unhide a comment a campaign hid",
    mutatesExisting: true,
    idempotent: true,
    // Makes the comment visible on Instagram again.
    openWorld: true,
    confirm: "always",
    description:
      "Make a comment a campaign hid visible on Instagram again, and record it in comment activity. Pass confirm: true after the coach approves. Answers status failed with a failureCode when Instagram refuses, and 409 when the comment is not hidden or Instagram is not connected.",
  }),
  op({
    id: "campaigns.overlaps",
    title: "List overlapping campaigns",
    description:
      "List pairs of published campaigns that can start on the same comment, message, or story event, the rules they share, and which one answers. With query.campaignId, compare that campaign's current draft with the published campaigns. Check this before publishing a campaign.",
  }),
  op({
    id: "campaigns.instagramMedia",
    title: "List Instagram posts for a campaign",
    // Read live from Instagram's Graph API.
    openWorld: true,
    description:
      "List the coach's Instagram posts and reels, newest first, or (query.kind stories) the stories from the last 24 hours, read live from Instagram, to pick what a comment or story campaign watches. query.ids looks up media by ID, and query.link the post or reel behind a pasted Instagram link. Answers 409 when Instagram is not connected.",
  }),
  op({
    id: "campaigns.compare",
    title: "Compare campaign results",
    description:
      "Compare every campaign that is not archived over a date range: triggered, DM sent, delivered, replied, qualified, and booked counts, booking rate, and failures. query.since and query.until default to the last 30 days. A booking made after the lead enrolled counts, whichever channel it came through. Flags no_activity (live, no trigger in 7 days) and failures_rising.",
  }),
  op({
    id: "campaigns.analytics.funnel",
    title: "Read a campaign's funnel",
    description:
      "Read one campaign's funnel from trigger to booked call: each stage's count and its rate from the stage before. query.since and query.until default to the last 30 days. commentActivity counts the comments the campaign skipped or failed to answer. Qualified means Luca marked the lead qualified while in this campaign; booked counts any later booking that is not cancelled or a no-show.",
  }),
  op({
    id: "campaigns.analytics.breakdown",
    title: "Break down a campaign's funnel",
    // A ref is whatever the person who made an ig.me link typed into it.
    untrustedContent: true,
    description:
      "Break one campaign's funnel down by query.dimension: post, keyword, trigger_kind, ref (ig.me link), ad, or split_variant, largest group first. query.since and query.until default to the last 30 days. A lead counts once in each group they came in through, so rows can add up to more than the funnel totals. A row whose key is null holds enrollments with no recorded source.",
  }),
  op({
    id: "campaigns.tags.list",
    title: "List campaign tags",
    description:
      "List the workspace's campaign tags by name, with how many campaigns carry each. Read this for the tag ids the other campaign tools take.",
  }),
  op({
    id: "campaigns.tags.create",
    title: "Create a campaign tag",
    description:
      "Create a tag for grouping campaigns. body.name is 1 to 40 characters and unique in the workspace, ignoring case; a taken name answers 409 campaign_tag_name_taken.",
  }),
  op({
    id: "campaigns.tags.rename",
    title: "Rename a campaign tag",
    idempotent: true,
    description:
      "Rename a tag on every campaign that carries it. A taken name answers 409 campaign_tag_name_taken.",
  }),
  op({
    id: "campaigns.tags.delete",
    title: "Delete a campaign tag",
    idempotent: true,
    description:
      "Delete a tag and take it off every campaign. The campaigns themselves stay as they are. Answers the tags that remain.",
  }),
  op({
    id: "campaigns.bulk.tags",
    title: "Tag several campaigns",
    mutatesExisting: true,
    idempotent: true,
    description:
      "Add body.addTagIds to, and remove body.removeTagIds from, up to 100 campaigns. A tag cannot be in both lists. Answers one result per campaign.",
  }),
  op({
    id: "campaigns.bulk.duplicate",
    title: "Duplicate several campaigns",
    description:
      "Copy up to 100 campaigns into fresh unpublished drafts named <name> (copy), with their tags, leaving the originals alone. Answers one result per campaign with createdCampaignId. A trialing coach at the trial campaign cap gets the rest skipped with campaign_cap_reached.",
  }),
  op({
    id: "campaigns.enroll.batch",
    title: "Enroll several leads in a campaign",
    openWorld: true,
    confirm: "always",
    description:
      "Enroll up to 100 leads (body.leadIds) into the campaign's latest published version, which starts the campaign's automation for each, so pass confirm: true after the coach approves the list. Luca skips, with the reason, a lead who opted out, is already in an active or waiting run, is held by a cooldown, or whose messaging window no longer allows the first message; a lead whose run finished starts again. A campaign that is not published answers 409 campaign_not_published, and 409 feature_off means Campaigns is turned off.",
  }),
];
