# Changelog

Notable changes to `@setluca/mcp` and the hosted server at `mcp.setluca.com`.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this package follows [semantic versioning](https://semver.org/spec/v2.0.0.html).
What counts as a breaking change for an MCP server is spelled out in
[docs/release.md](./docs/release.md): removing or renaming a tool, tightening an
input schema, or changing what a tool does to a workspace.

## [Unreleased]

## [0.11.0] - 2026-12-25

### Breaking

Luca 0.22.0 tightened these inputs, and the tool schemas follow it:

- `luca_leads_create` and `luca_leads_update` take `stage` only from Luca's
  eight stages.
- `luca_campaigns_create`, `luca_campaigns_draft_update`, and
  `luca_campaigns_generate` no longer take a `wait_for_event` node.
- `luca_learning_ab_tests_list` no longer takes `status: archived`, and
  `luca_broadcasts_list` no longer takes `status: failed`. A broadcast that
  stops sending now pauses.
- `luca_broadcasts_create` refuses unknown `segment` fields, and each segment
  group needs at least one rule. `batchSize` is deprecated.

### Added

- `luca_features_list`, `luca_features_preview`, `luca_features_set`, and
  `luca_features_set_many` read and change the coach's feature switches.
  Preview changes nothing. Setting needs `confirm: true`, because turning a
  feature back on releases the messages it held. The new `features:read` scope
  is in `luca:read`, and `features:write` is in `luca:full`.
- `luca_autonomy_list` and `luca_autonomy_set` read and change what Luca may do
  without the coach, per trigger. Through a connection a trigger can move to off
  or review; raising one to auto answers `403 auto_needs_coach`.
- `luca_safety_dead_letters_list`, `luca_safety_dead_letters_metrics`,
  `luca_safety_dead_letters_get`, `luca_safety_dead_letters_replay`, and
  `luca_safety_dead_letters_discard` show the work Luca gave up on and retry or drop it. Replay needs
  `confirm: true`, because an outbound message reaches the lead.
- `luca_integrations_catalog`, `luca_integrations_connections_list`,
  `luca_integrations_activity_list`, `luca_integrations_usage_read`,
  `luca_integrations_crm_mappings_read`, and
  `luca_integrations_crm_sync_runs_apply`. Apply needs `confirm: true`.
- `luca_campaigns_compare`, `luca_campaigns_analytics_funnel`, and
  `luca_campaigns_analytics_breakdown` read campaign results.
- `luca_campaigns_tags_list`, `luca_campaigns_tags_create`,
  `luca_campaigns_tags_rename`, `luca_campaigns_tags_delete`,
  `luca_campaigns_bulk_tags`, and `luca_campaigns_bulk_duplicate` organize
  campaigns.
- `luca_campaigns_enroll_batch` enrolls up to 100 leads and skips the ones the
  campaign cannot take. It needs `confirm: true`.
- `luca_campaigns_overlaps`, `luca_campaigns_instagram_media`, and
  `luca_campaigns_comment_events_unhide` (with `confirm: true`).
- `luca_inbox_summary` counts what waits for the coach by why it waits, and
  `luca_home_stats` reads the numbers on Home.
- `luca_review_queue_snapshot` and `luca_leads_opt_out_restore` (with
  `confirm: true`).

### Changed

- The contracts are pinned to Luca `032aadf187`, the 0.22.0 release.
- `luca_channels_set_ai_dm_auto_send` can only turn auto-send off through a
  connection, and Luca has deprecated the route in favor of Autonomy. It keeps
  its `confirm: true` for `enabled: true` and is no longer marked open-world.
- `luca_integrations_crm_oauth_url` and
  `luca_integrations_crm_connections_disconnect` are marked open-world: for
  HubSpot they reach Composio.
- `luca_campaigns_list` takes `status: open`, `search`, `tagId`,
  `triggerKind`, `channel`, and `mediaId`.
- `luca_campaigns_enroll` applies the same opt-out, cooldown, and
  messaging-window checks as `luca_campaigns_enroll_batch`. A lead it does not
  enroll comes back with `created: false`, a `reason`, and `enrollment` null
  unless a run is under way.
- `luca_campaigns_comment_events_list` takes `since` and `until`.
- `luca_campaigns_draft_update`, `luca_campaigns_publish`,
  `luca_campaigns_enrollments_resume`, and
  `luca_campaigns_enrollments_timeline` describe what their routes now do.
- `luca_cadences_rescue_start` and `luca_rescue_silent_leads` describe the
  follow-up plans that replaced the fixed cadence. `cadenceTemplate` no longer
  sets timing.
- The booking, CRM connection, CRM sync, CRM push, knowledge sync, and morning
  report tools describe what their routes now return and refuse.

## [0.10.0] - 2026-11-18

### Breaking

- Removed `luca_learning_panel`. Luca removed `GET /api/teach-luca` along
  with the Teach Luca questions it read, so the tool has nothing left to call.

### Changed

- The contracts are pinned to Luca `aa786e12fc`, which adds Go live: a
  workspace sends nothing on its own until the coach finishes Set up Luca and
  presses Go live in the app. The server instructions say so, and so do the
  tools it affects. `luca_broadcasts_launch`, `luca_broadcasts_resume`,
  `luca_campaigns_publish`, and `luca_campaigns_set_status` (to `published`)
  answer `409 workspace_not_live` before then.
  `luca_channels_set_ai_dm_auto_send`, `luca_cadences_rescue_start`,
  `luca_rescue_silent_leads`, and the booking type tools explain that their
  unattended sends wait for Go live.
- `luca_coach_profile` returns `lucaLiveAt` and `liveDialogSeenAt`.
  `lucaLiveAt` is null until the workspace goes live.

## [0.9.0] - 2026-11-11

### Added

- Confirm-gated tools ask the coach directly when the client can show a form
  (MCP form-mode elicitation). The call answers `input_required` with an
  approval prompt that names the tool and its arguments, and runs only when the
  coach approves. A decline fails with the new `approval_declined` code, and
  `confirm: true` from the model no longer skips the prompt on these clients.
  Clients without form support, including 2025-revision clients on the hosted
  server, keep the `confirm: true` rule unchanged.
- The hosted server answers Muse's server-ownership challenge at
  `/.well-known/muse-challenge/<token>`, for the token in
  `MUSE_CHALLENGE_TOKEN` only.
- A public `setluca` skill at `skills/setluca/SKILL.md`, which skills.sh and
  ClawHub list, with the same copy inside the Claude Code plugin. The Claude
  Code plugin also gains a README.

## [0.8.1] - 2026-11-10

No tool or schema changes. This release puts the client plugin manifests into a
tagged release, which is where Gemini CLI installs an extension from.

### Added

- Plugin manifests for Claude Code (`plugins/claude/`, installable through the
  repository's `.claude-plugin/marketplace.json`), Cursor (`plugins/cursor/`),
  and Gemini CLI (`gemini-extension.json`). Each connects to
  `https://mcp.setluca.com/mcp`, and `registry:check` fails when a manifest's
  version or server drifts from the package.

### Changed

- The README's example prompt asks about the latest campaign, and the npm
  keywords are `setluca`, `mcp`, `model-context-protocol`, and `dm-sales`.
- The README and the client setup guide send Claude users to the SetLuca
  listing in the Claude directory first. Pasting the URL stays the path for
  ChatGPT and other clients.
- `submission/claude/README.md` reports the full tool sweep in section 9.
- The server card's icons carry a new version tag, `mark-1`, so a client that
  cached the old wordmark fetches the redesigned SetLuca mark.

## [0.8.0] - 2026-11-08

### Added

- `luca_campaigns_enrollments_resume` resumes a campaign enrollment that stayed
  paused after the coach approved a safety review. It needs `confirm: true`.
- `luca_review_queue_kept_campaigns` lists the campaigns a safety approval kept
  paused, which is how to find the enrollment to resume.
- The hosted server accepts the live sweep's webhook deliveries at
  `POST /sweep/webhook` and drops them. It used to answer 404, which made Luca
  disable the sweep's subscription before its replay steps ran.

### Changed

- Pinned to Luca `7668f9d` (v0.11.1).
- `luca_channels_get` also answers `coachState`, the channel's state as the coach
  sees it, with the actions it allows.
- Built on Effect 4.1.2 and the MCP SDK 2.4.0, up from 4.0.6 and 2.3.0. The
  upgrade changes no tool's input or output schema.

### Fixed

- The hosted server's browser origin check compares with `MCP_PUBLIC_ORIGIN`, not
  the request's own `Host`, which a DNS-rebinding page can set along with its
  `Origin`. `createRemoteHandler` takes this as `publicHostname`.
- A confirm-gated tool's refusal no longer breaks that tool's output schema, which
  made Inspector and any client validating as strictly reject the answer and lose
  the message. Its machine-readable code moves from `structuredContent.error` to
  `_meta["setluca.com/error"]`.

## [0.7.1] - 2026-11-07

No tool, schema, or hosted server behavior changes. The hosted sweep runs the
latest release's plan, so this release is what moves it to the new account.

### Changed

- The tool sweep runs on `support@setluca.com` and refuses any other account. Its
  calendar invites go to `support+lead@setluca.com`.

## [0.7.0] - 2026-11-06

### Breaking

- `luca_usage_messages` is gone. Luca removed the message pool and its route,
  so no call that worked is lost. `luca_usage_spend` is what remains for usage.
- `luca_campaigns_generate` no longer takes `idempotencyKey`. The route no
  longer has one to dedupe, because it saves nothing.
- `luca_campaigns_comment_simulation_suite_run` no longer takes `body`. Luca
  removed `autoSend`, the only field it held.
- `luca_bookings_types_list` needs `luca:draft`, up from `luca:read`, because
  running it changes call types. New connections have both by default, so only a
  read-only connection loses it.

### Added

- `luca_broadcasts_resume` resumes a broadcast that billing paused, once the
  coach has bought a pack or updated the card. It sends the remaining messages
  to live leads, so it requires `confirm: true`. With `luca_usage_messages`
  gone, the list stays at 223 tools.
- `@setluca/mcp/remote` exports `bearerTokenResolver`, which reads a developer
  key as one and any other bearer token as an OAuth access token, the way the
  hosted Worker always has. A self-hosted handler built on it now accepts the
  same tokens `mcp.setluca.com` does, OAuth included, instead of developer keys
  only.

### Fixed

- `luca_campaigns_generate` reads as what it does: `readOnlyHint: true`,
  `idempotentHint: true`, and the title "Generate a campaign plan". It computes
  a plan and returns it, but it was marked as a write while its description
  said nothing is created, the mismatch OpenAI's review flags. Luca now serves
  the route as a read, with no audit row and no stored idempotency response, so
  it needs `campaigns:read` and `luca:draft` instead of `campaigns:write` and
  `luca:queue_ops`.
- `luca_bookings_types_list` reads as what its route now does: `readOnlyHint:
  false`, `destructiveHint: true`, `openWorldHint: true`, and the title "Sync and
  list call types". Since Luca v0.8.0 the route copies event types from a
  connected Cal.com or Calendly account into the coach's call types before it
  answers, adding, updating, and switching them off. It was still marked as a
  read that stays inside the workspace.
- `luca_voice_profile` and the `luca://voice/profile` resource frame their output
  as untrusted. Luca added a style brief that a model writes from the coach's
  replies, which can quote leads. The text now names the brief and the measured
  style, and a redacted-tier key reads the brief as null.
- Six hints now match what their routes do, after every tool was compared with
  its handler:
  - `destructiveHint: true` on `luca_bookings_guest_links_create`, which
    replaces the booking's live links; `luca_bookings_types_create`, which can
    clear the default flag on other types; `luca_bookings_types_attendees_add`,
    which overwrites an attendee already listed; and
    `luca_campaigns_comment_simulation_suite_run`, which stamps its verdict onto
    the draft;
  - `openWorldHint: true` on `luca_leads_drafting_pause`, because a timed pause
    resumes by itself and Luca then drafts through OpenRouter;
  - `openWorldHint: false` on `luca_integrations_crm_connections_webhooks_setup`,
    which saves settings in SetLuca and registers nothing in the CRM.
- Descriptions and justifications that said more than the API does:
  - `luca_campaigns_set_status` no longer offers archiving, which the API refuses
    for API keys and OAuth tokens;
  - `luca_book_call` and `luca_bookings_provider_requests_create` no longer say the
    lead gets Luca's confirmation, which is a draft for the coach to review;
  - `luca_integrations_crm_connections_health` no longer says it probes the CRM
    live or detects an outage;
  - `luca_review_queue_restore` and the reject tools say a booking message cannot
    be restored, where they named a recovery window that does not exist;
  - `luca_bookings_lifecycle_resolution` no longer offers a sync retry or claims a
    `booking.cancelled` webhook;
  - `luca_broadcasts_retry` says it also resumes a broadcast paused by hand, and
    `luca_campaigns_publish` that inbound messages can trigger a live campaign;
  - others name effects they left out, such as a lead stage change, a webhook, or
    the suggestions and invitations a delete takes with it.
- `luca_channels_set_ai_dm_auto_send` no longer says turning a channel on also
  turns on the workspace switch. Luca stopped doing that for API keys and OAuth
  tokens: the channel sends only while that switch is already on.
- Tool schemas no longer contain fields that constrain nothing. The MCP
  Inspector's `tools/list --strict` reported 25 of them across 18 tools: free
  form fields such as `customFields` and `qualification`, nine results whose
  route declares no body, and the segment rule `value` in
  `luca_broadcasts_create`. Each is now spelled out as any JSON value, one
  branch per type, which accepts exactly what it accepted before, so no call
  that worked is refused.

### Changed

- Contracts are pinned to Luca `7c4c258`, the v0.9.1 production release, which
  serves `luca_campaigns_generate` as a read. `luca_reports_scorecard` gains an
  optional `period` query, `luca_conversations_list` gains `channels`, `unread`,
  and `status` filters, and results across conversations, the review queue,
  bookings, campaigns, voice, knowledge, usage, and revenue gain fields.
- `luca_campaigns_draft_update` tells the agent to read the campaign first and
  send its `draft.updatedAt` as `body.expectedDraftUpdatedAt`. Luca now refuses a
  draft save without it, with a 428, so an agent cannot overwrite a coach's edits
  it never saw.
- `luca_campaigns_generate` tells the agent that a new brief has to say where
  leads come from, in `body.source` or `body.prompt`, and that a comment campaign
  has to name its word in `body.prompt`. Luca now answers 400 without them.
- The ChatGPT package moves to `0.1.5` for the next resubmission. The hints on
  the coach-webhook tools and on the OpenRouter drafting and media retry tools
  do not change.

### Security

- The MCP SDK now resolves Zod 4.6.6, which fixes
  [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5),
  memory exhaustion when validating oversized collections.

## [0.6.0] - 2026-10-24

### Breaking

- `luca_knowledge_approve_suggestion` is gone, which leaves 223 tools. Luca
  made approving a profile suggestion session-only, because approval writes
  the coach profile that every later draft reads and needs a person in the
  loop. Since that release, every call from an API key or OAuth token got 403,
  so no call that worked is lost. Coaches approve suggestions in the app;
  `luca_knowledge_suggestions` lists them and
  `luca_knowledge_reject_suggestion` still turns one down.

### Changed

- Contracts are pinned to Luca `621b92a`, the v0.4.0 production release.
  `luca_bookings_availability` and `luca_bookings_managed_availability`
  document that `start` defaults to now and `end` to seven days after `start`.

## [0.5.2] - 2026-10-23

### Fixed

- Connections keep working past their first hour. The 401 challenge now asks
  for `offline_access` along with the luca scopes, and the authorization server
  issues a refresh token only when the grant carries it. Claude and ChatGPT ask
  for exactly what the challenge names, so until now neither got a refresh
  token and each connection lapsed with its one-hour access token.
- claude.ai can connect. `serverInfo` no longer carries `icons`, which makes
  claude.ai abandon the session after `initialize`
  ([anthropics/claude-ai-mcp#474](https://github.com/anthropics/claude-ai-mcp/issues/474)).
  The server card at `/.well-known/mcp/server-card.json` still lists them.
- `luca_conversations_media_retry` and `luca_review_queue_media_retry` set
  `openWorldHint: true`. A retried transcription sends the voice note to
  OpenRouter's speech-to-text. Neither reaches a lead, so neither needs
  `confirm: true`.
- `luca_analytics_rollup` returns per-campaign analytics. It looked for
  campaigns under `items`, but the API lists them under `campaigns`, so its
  `campaigns` section had always come back empty.
- `luca_conversations_send_status`, `luca_bookings_managed_availability`, and
  `luca_webhooks_events_list` require `query`. Each route has a required query
  parameter, so a call without `query` already failed with the API's 400; the
  tool schema now says so. No call that worked before is rejected.
- `luca_leads_draft` and `luca_draft_reply` set `destructiveHint: true` and
  `openWorldHint: true`. Drafting again replaces the lead's earlier unapproved
  draft from these tools, and the drafter sends the conversation to
  OpenRouter's language model, the same reach that makes a transcription
  retry open-world. Neither sends to the lead, so neither needs
  `confirm: true`.
- Descriptions that said more than the API does:
  - `luca_campaigns_generate` builds its plan with fixed rules, not an AI
    model;
  - `luca_leads_update` cannot set a score;
  - `luca_reschedule_call`, `luca_bookings_update`, and `luca_bookings_cancel`
    say that a Google Calendar booking's calendar emails the lead, and Cal.com
    may too, where the reschedule tool had said no message is sent.

### Changed

- The 401 challenge asks for every scope instead of `luca:read luca:draft`.
  Claude requests what the challenge names, and the consent screen offers only
  what was requested, so a coach could not let Claude send or book. The consent
  screen still starts at read and draft, with every higher scope unticked.
- Built on Effect 4.0.6, up from 4.0.0. Its JSON Schema output flattens a
  nested `anyOf`, which reshapes `luca_close_call_loop`'s output schema without
  changing what it accepts. No other tool's schema changed.
- `typecheck` and `build` run the Effect language service
  ([`@effect/tsgo`](https://github.com/Effect-TS/tsgo)) and fail on any of its
  errors, warnings, or suggestions.

## [0.5.1] - 2026-10-22

### Fixed

- Tool annotations now match what each tool does, as the October 2026 audit
  for the OpenAI app directory listed them. All 203 tools it covered match its
  corrected values, and the 21 tools added in 0.5.0 follow the same rules.
  - `idempotentHint` is true for 33 writes that a repeat with the same input
    cannot move further, such as `luca_leads_notes_delete`,
    `luca_insights_dismiss`, `luca_broadcasts_cancel`, and
    `luca_pause_cadence`. It was true only for reads before.
  - `openWorldHint` is true for writes the coach's webhook subscribers hear
    about (`luca_leads_create`, `luca_leads_update`,
    `luca_leads_identities_attach`, `luca_review_queue_reject`,
    `luca_review_queue_bulk_reject`, `luca_broadcasts_pause`) and for the call
    summaries that later reach the CRM (`luca_call_events_summary_generate`,
    `luca_call_events_backfill`). None of them needs `confirm: true`.
  - `luca_leads_import_preview` is read-only. It saves nothing.
  - `luca_integrations_crm_connections_schema` is no longer read-only, because
    it refreshes Luca's cached copy of the CRM schema.
  - `luca_review_queue_objection_variant` is no longer destructive. It adds a
    learning event and leaves the draft as it was.
- `luca_integrations_crm_sync_runs_create` is titled "Preview a CRM sync" and
  no longer asks for `confirm: true` or claims to reach the CRM. The API
  refuses a live sync, so the tool only records a dry-run preview.
- `luca_reschedule_call` says that a Cal.com or Google Calendar move waits for
  the provider: until it confirms, the booking reads `pending_provider` and
  keeps its old time.

## [0.5.0] - 2026-10-22

### Breaking

- `luca_book_call` now books the call on the coach's calendar provider, which
  sends the lead an invite, instead of only recording a booking in Luca. It
  takes `bookingTypeId` and `inviteeEmail`, both required, plus an optional
  `inviteeName` and `timezone`, and no longer takes `provider`. It books the
  call type's open slot that starts at `slotAt`, and answers
  `slot_not_available` with the open slots when that slot is taken, including
  when it goes between the read and the booking. A slot list it cannot read
  fails the call rather than reading as a full calendar. A call that used the
  old arguments is refused by the input schema. To record a call that is already on
  a calendar, use `luca_bookings_create`.

### Added

- Add 21 tools for API routes Luca shipped since 0.4.0, bringing the full
  toolset to 224:
  - Leads: `luca_leads_drafting_pause` and `luca_leads_drafting_resume`.
  - Conversations: `luca_conversations_send_status`,
    `luca_conversations_reply_failure_retry`,
    `luca_conversations_reply_failure_dismiss`, and
    `luca_conversations_media_retry`.
  - Review queue: `luca_review_queue_summary`, `luca_review_queue_changes`,
    `luca_review_queue_drafting`, `luca_review_queue_drafting_cancel`,
    `luca_review_queue_drafting_retry`, `luca_review_queue_drafting_dismiss`,
    `luca_review_queue_regenerate`, `luca_review_queue_bulk_approve`, and
    `luca_review_queue_bulk_reject`.
  - Bookings: `luca_bookings_recovery_get`, `luca_bookings_recovery_stop`,
    `luca_bookings_provider_requests_create`, and
    `luca_bookings_provider_requests_get`.
  - `luca_integrations_crm_connections_disconnect` and
    `luca_channels_set_ai_dm_auto_send`.

  Tools that can send to a lead, book on a calendar, disconnect a CRM, or turn
  auto-send on need `confirm: true`. Resuming a lead, retrying a draft, and
  regenerating a draft are gated too: with auto-send on, the new draft can reach
  the lead without review.

### Changed

- Name the product SetLuca in the README, the npm description, the MCP
  registry description, and the review-queue resource title, and drop wording
  directories flagged. The npm package
  now links to https://setluca.com, and the registry entry links the public
  GitHub repository.
- The `LICENSE` file now holds the Apache License 2.0 that `package.json`
  already named. It held the MIT text, so npm and GitHub disagreed.
- The server introduces itself as SetLuca and names the channels that are live
  today, Telegram, Instagram, and Messenger, with WhatsApp coming soon. It used
  to list all four as if they were live.
- No tool in the Claude toolset names another tool in its description.
  `luca_draft_reply` no longer tells the model to approve with
  `luca_approve_and_send`, which the Claude set leaves out. It now says the
  draft waits in the review queue for the coach and never sends, whatever the
  channel's auto-send setting. `luca_triage_inbox`, `luca_post_call_queue`,
  and `luca_analytics_deep_dive` lost their pointers to other tools too.
- `luca_call_events_feedback` now asks for `luca:queue_ops` instead of
  `luca:draft`. A `no_show` report can start recovery messages to the lead, and
  Luca's API refuses one from a key below `queue_ops`, so a draft-only grant no
  longer lists the tool as one it can call.

### Fixed

- Serve a favicon and the SetLuca icons on `mcp.setluca.com`. Claude shows a
  connector without its own icon with the favicon Google indexed for its
  domain, and `/favicon.ico` answered 404.
- The browser page at `/` and `/mcp` now names SetLuca, links to the connection
  guide at `https://setluca.com/connect`, and asks search engines not to index
  it. It also answers a link checker's `HEAD`. MCP clients still get the 401
  OAuth challenge.
- `luca_call_events_summary_replace` and `luca_call_events_push_to_crm` now ask
  for `luca:full`, the tier Luca's API requires for them. They said
  `luca:queue_ops`, so a queue_ops grant listed them and then got a 403.
- Mark `luca_insights_settings_get` read-only. Luca's API now returns the
  default alert settings without creating a row, so the read no longer counts
  as a write.
- Let a call leave out a request body the API marks optional. Every body was
  required, so `luca_review_queue_approve` without edits, and 15 other tools,
  demanded a `body` argument the API does not need.

## [0.4.0] - 2026-10-13

### Added

- Add a `claude` toolset, selected with `?toolset=claude` or
  `LUCA_TOOLSET=claude`. It lists a fixed set of 43 tools for the Claude
  connector directory and lists only the `luca-api-planner` and
  `luca-morning-report` prompts. For an OAuth connection
  it also hides tools above the grant's capability tier, so a `luca:read` grant
  sees 39. The `full` and `tasks` toolsets are unchanged.

## [0.3.7] - 2026-10-13

### Fixed

- Describe what `luca_book_call` does: it records a booked call in Luca, but it
  doesn't create a calendar event or send the lead an invite. Its description
  said it booked a slot the provider confirmed.
- Describe which bookings `luca_reschedule_call` can move. Manual bookings move
  in Luca. Cal.com and Google Calendar bookings also move on that calendar.
  Calendly, GoHighLevel and iClosed bookings are refused, and so is a provider
  booking with no calendar event.

## [0.3.6] - 2026-10-13

### Fixed

- Accept requests from Claude's custom connector at `mcp.setluca.com`. Its
  `https://claude.ai` origin got a 403 before sign-in instead of the 401 OAuth
  challenge, so connecting from Claude failed.

## [0.3.5] - 2026-10-06

### Fixed

- Put redacted-content guidance beside successful tool results that contain
  lead-authored content. Clients can now see the warning with the returned data,
  even when they ignore server instructions and output-schema annotations.

## [0.3.4] - 2026-10-06

### Fixed

- Tell AI clients that a redacted OAuth grant may blank lead names and draft
  text. Empty sensitive fields must be reported as unavailable, not as proof
  that the underlying record is empty.

## [0.3.3] - 2026-10-06

### Fixed

- Mark live booking provider and calendar reads, plus call feedback that can
  start no-show recovery, as reaching outside the Luca workspace in MCP tool
  annotations.
- Mark booking outcomes that can queue CRM deal-stage updates as reaching
  outside Luca, calendar selection as reading Google, and CRM OAuth URL creation
  as a state-changing GET. State-changing GETs no longer retry without an
  idempotency key.
- Require confirmation for won or lost booking outcomes, directly and through
  the call-closing task tool, before either can queue a connected CRM deal update.
  Existing calls without `confirm: true` now receive `confirmation_required`;
  this safety change is intentionally included in 0.3.3 despite the normal
  major-version rule for a changed tool-call contract.
- Keep unexpected tool and transport error messages out of client results and
  Worker logs.

## [0.3.2] - 2026-10-06

### Fixed

- Correct MCP safety hints for CRM schema and health probes, knowledge-source
  syncs, and the settings read that creates defaults on first use.
- Clarify the display names and descriptions of the ghosted-lead analytics and
  weekly business report tools without changing their stable tool names.

## [0.3.1] - 2026-10-06

### Fixed

- Restore authenticated remote MCP discovery and tool calls on Cloudflare.
  Token checks and tool requests now use a direct service binding to Luca's API,
  avoiding the public API's WAF challenge. Both paths use Cloudflare's supported
  manual redirect mode and still reject redirected responses without forwarding
  credentials.

### Changed

- The remote tool catalog includes explicit safety annotations for directory
  review. The protocol suite checks the published `tools/list` shape.

## [0.3.0] - 2026-10-05

This is the first Luca MCP release from its own repository. The package and
hosted connection now share a release path, with checks against the Luca API
currently in production. The README starts with what people can do in Luca;
setup and development details live in the guides.

### Breaking

- **Tool names are snake_case throughout.** Operation tools used the camelCase
  of their operation id, so the list mixed `luca_analytics_speedImpact` with
  `luca_book_call`. Every name now matches the task tools' casing. 73 tools
  are renamed; the other 130 keep their names. A client or saved prompt that
  calls an old name gets an unknown-tool error. 203 tools ship: 188 operations
  and 15 task tools.

  <details>
  <summary>Every renamed tool</summary>

  | Old name                                          | New name                                           |
  | ------------------------------------------------- | -------------------------------------------------- |
  | `luca_leads_fieldDefinitions_list`                | `luca_leads_field_definitions_list`                |
  | `luca_leads_fieldDefinitions_upsert`              | `luca_leads_field_definitions_upsert`              |
  | `luca_leads_importPreview`                        | `luca_leads_import_preview`                        |
  | `luca_leads_importApply`                          | `luca_leads_import_apply`                          |
  | `luca_reviewQueue_list`                           | `luca_review_queue_list`                           |
  | `luca_reviewQueue_explain`                        | `luca_review_queue_explain`                        |
  | `luca_reviewQueue_approve`                        | `luca_review_queue_approve`                        |
  | `luca_reviewQueue_reject`                         | `luca_review_queue_reject`                         |
  | `luca_reviewQueue_restore`                        | `luca_review_queue_restore`                        |
  | `luca_reviewQueue_media_retry`                    | `luca_review_queue_media_retry`                    |
  | `luca_reviewQueue_sla`                            | `luca_review_queue_sla`                            |
  | `luca_reviewQueue_objectionVariant`               | `luca_review_queue_objection_variant`              |
  | `luca_bookings_managedAvailability`               | `luca_bookings_managed_availability`               |
  | `luca_bookings_outcomeReasons_list`               | `luca_bookings_outcome_reasons_list`               |
  | `luca_bookings_needsOutcome`                      | `luca_bookings_needs_outcome`                      |
  | `luca_bookings_lifecycleAttention`                | `luca_bookings_lifecycle_attention`                |
  | `luca_bookings_lifecycleResolution`               | `luca_bookings_lifecycle_resolution`               |
  | `luca_bookings_providerSync_retry`                | `luca_bookings_provider_sync_retry`                |
  | `luca_bookings_guestLinks_create`                 | `luca_bookings_guest_links_create`                 |
  | `luca_bookings_guestLinks_revoke`                 | `luca_bookings_guest_links_revoke`                 |
  | `luca_bookings_outcomeReasons_create`             | `luca_bookings_outcome_reasons_create`             |
  | `luca_bookings_outcomeReasons_update`             | `luca_bookings_outcome_reasons_update`             |
  | `luca_callEvents_needingFeedback`                 | `luca_call_events_needing_feedback`                |
  | `luca_callEvents_get`                             | `luca_call_events_get`                             |
  | `luca_callEvents_byBooking`                       | `luca_call_events_by_booking`                      |
  | `luca_callEvents_byLead`                          | `luca_call_events_by_lead`                         |
  | `luca_callEvents_feedback`                        | `luca_call_events_feedback`                        |
  | `luca_callEvents_summary_generate`                | `luca_call_events_summary_generate`                |
  | `luca_callEvents_summary_replace`                 | `luca_call_events_summary_replace`                 |
  | `luca_callEvents_pushToCrm`                       | `luca_call_events_push_to_crm`                     |
  | `luca_callEvents_undoOutcome`                     | `luca_call_events_undo_outcome`                    |
  | `luca_callEvents_backfill`                        | `luca_call_events_backfill`                        |
  | `luca_campaigns_providerCapabilities`             | `luca_campaigns_provider_capabilities`             |
  | `luca_campaigns_commentEvents_list`               | `luca_campaigns_comment_events_list`               |
  | `luca_campaigns_commentSimulationSuite_run`       | `luca_campaigns_comment_simulation_suite_run`      |
  | `luca_campaigns_setStatus`                        | `luca_campaigns_set_status`                        |
  | `luca_webhooks_testDelivery`                      | `luca_webhooks_test_delivery`                      |
  | `luca_webhooks_signatureGuide`                    | `luca_webhooks_signature_guide`                    |
  | `luca_webhooks_events_bulkReplay`                 | `luca_webhooks_events_bulk_replay`                 |
  | `luca_integrations_crm_oauthUrl`                  | `luca_integrations_crm_oauth_url`                  |
  | `luca_integrations_crm_connections_webhooksSetup` | `luca_integrations_crm_connections_webhooks_setup` |
  | `luca_integrations_crm_syncRuns_list`             | `luca_integrations_crm_sync_runs_list`             |
  | `luca_integrations_crm_syncRuns_create`           | `luca_integrations_crm_sync_runs_create`           |
  | `luca_coach_nicheProfile`                         | `luca_coach_niche_profile`                         |
  | `luca_coach_objectionPlaybook`                    | `luca_coach_objection_playbook`                    |
  | `luca_coach_postCallSettings`                     | `luca_coach_post_call_settings`                    |
  | `luca_coach_postCallCrmMapping`                   | `luca_coach_post_call_crm_mapping`                 |
  | `luca_coach_postCallDealSync`                     | `luca_coach_post_call_deal_sync`                   |
  | `luca_coach_auditLog`                             | `luca_coach_audit_log`                             |
  | `luca_insights_unreadCount`                       | `luca_insights_unread_count`                       |
  | `luca_insights_markRead`                          | `luca_insights_mark_read`                          |
  | `luca_insights_markActioned`                      | `luca_insights_mark_actioned`                      |
  | `luca_learning_frameworkPerformance`              | `luca_learning_framework_performance`              |
  | `luca_learning_abTests_list`                      | `luca_learning_ab_tests_list`                      |
  | `luca_learning_abTests_get`                       | `luca_learning_ab_tests_get`                       |
  | `luca_knowledge_approveSuggestion`                | `luca_knowledge_approve_suggestion`                |
  | `luca_knowledge_rejectSuggestion`                 | `luca_knowledge_reject_suggestion`                 |
  | `luca_memory_setArchived`                         | `luca_memory_set_archived`                         |
  | `luca_cadences_rescueStart`                       | `luca_cadences_rescue_start`                       |
  | `luca_analytics_speedImpact`                      | `luca_analytics_speed_impact`                      |
  | `luca_analytics_callIntelligence`                 | `luca_analytics_call_intelligence`                 |
  | `luca_analytics_callIntelligenceCalls`            | `luca_analytics_call_intelligence_calls`           |
  | `luca_analytics_ghostedLeads`                     | `luca_analytics_ghosted_leads`                     |
  | `luca_analytics_trustScore`                       | `luca_analytics_trust_score`                       |
  | `luca_analytics_leadScore`                        | `luca_analytics_lead_score`                        |
  | `luca_analytics_lossReasons`                      | `luca_analytics_loss_reasons`                      |
  | `luca_analytics_contentAttribution`               | `luca_analytics_content_attribution`               |
  | `luca_analytics_contentPerformance`               | `luca_analytics_content_performance`               |
  | `luca_analytics_topicPerformance`                 | `luca_analytics_topic_performance`                 |
  | `luca_analytics_benchmarkConsent`                 | `luca_analytics_benchmark_consent`                 |
  | `luca_analytics_learningInsights`                 | `luca_analytics_learning_insights`                 |
  | `luca_analytics_crmSyncHealth`                    | `luca_analytics_crm_sync_health`                   |
  | `luca_analytics_objectionDrilldown`               | `luca_analytics_objection_drilldown`               |

  </details>

- **A tool call with an argument the tool does not define fails.** It used to
  drop the field and run, so a typo such as `limt` silently fell back to the
  default. The error names the field, and no request is sent.
- **Seven further tools need `confirm: true`:**
  `luca_bookings_lifecycle_resolution`, `luca_bookings_provider_sync_retry`,
  `luca_call_events_summary_replace`, `luca_call_events_push_to_crm`,
  `luca_webhooks_test_delivery`,
  `luca_integrations_crm_connections_webhooks_setup`, and
  `luca_integrations_crm_sync_runs_create`. Each writes to a connected
  calendar or CRM, or posts to an outside URL. 27 operations are now gated,
  which covers every write that can reach past the workspace.
- **`luca_find_leads` takes `channel` as one of `telegram`, `instagram`,
  `messenger`, or `whatsapp`,** the values `GET /api/leads` accepts. Any other
  value fails before a request is sent.
- **The analytics task tools return what they could read.**
  `luca_analytics_rollup`, `luca_analytics_magic_monday`, and
  `luca_analytics_deep_dive` used to fail when any one read failed. Each
  section is now optional, and a `failedSections` list names the section and
  the error for every read that failed. The call fails only when every read
  does, or when a read is refused with a 401 or a scope 403.
- **Six more tools need `confirm: true`:** `luca_leads_import_apply`,
  `luca_leads_consents_grant`, `luca_bookings_cancel`,
  `luca_webhooks_subscriptions_create`, `luca_webhooks_subscriptions_update`,
  and `luca_campaigns_set_status` when it sets `published` (resuming sends). A
  client that called these without it now gets a tool error asking for it.
- **Two tools are gone.** `luca_integrations_crm_oauthCallback` and
  `luca_integrations_crm_webhooks_record` were provider callbacks that an agent
  had no reason to call.
- **`openWorldHint` is now `false` for most tools.** It is `true` only for the
  25 operations, and the task tools built on them, that can reach past the
  workspace: messaging a lead, posting to an outside URL, or writing to a
  connected calendar or CRM.
- **The remote resolver API changed.** `apiKeyResolver(settings)` and
  `oauthResolver(settings)` take the API base URL, auth header, and timeout as
  one settings object, and a `TokenResolver` returns `Option<LucaConfig>`.
  `ResolvedIdentity` and `chainResolvers` are gone. Pick a resolver by the
  token's shape with the new `looksLikeDeveloperKey`.
- **`LucaConfig.apiKey` is a `Redacted<string>`.** A custom `TokenResolver`
  wraps the key with `Redacted.make` from `effect/Redacted`, so a logged or
  inspected config prints `<redacted>` instead of the key.
- **Booking and moving a call need `confirm: true`:** `luca_book_call`,
  `luca_reschedule_call`, `luca_bookings_create`, and `luca_bookings_update`
  now match `luca_bookings_cancel`. A booking moves the lead to booked and
  notifies the coach's webhook subscribers; a move updates the connected
  calendar and the lead's reminder. All four now report `destructiveHint: true`.
  To migrate, show the coach the slot, then pass `confirm: true` once they
  approve it. A call without it returns a tool error and sends nothing.
- **`luca_close_call_loop` needs `confirm: true` when `attendance` is
  `no_show`.** That report can start recovery that messages the lead. Other
  attendance values run without it.
- **`provider` on `luca_book_call` and `luca_reschedule_call` is one of
  `manual`, `cal_com`, `calendly`, `google_calendar`, `iclosed`, or
  `gohighlevel`.** Any other value fails before a request is sent. It used to
  be skipped by the availability check without a word.
- **The hosted server checks developer keys.** A `luca_` key is checked with
  one `GET /api/capabilities` before a server is built, so a made-up key gets
  401 instead of a tool list. `apiKeyResolver(settings, fetchImpl?, checks?)`
  now resolves asynchronously and can fail with
  `TokenVerificationUnavailable`.
- **An empty `idempotencyKey` fails before a request is sent** on every task
  tool that takes one. It used to reach the API as a blank header.
- **`RemoteRateLimiters` has a required `perTokenAddress` limiter,** charged
  per client address on requests that carry a token.
- **`luca_call_events_feedback` asks for confirmation on a `no_show` report.**
  A no-show can start recovery messaging, so that outcome now needs
  `confirm: true`. Other outcomes need no confirmation, and the tool stays on
  the `luca:draft` scope. `luca_close_call_loop` keeps its own no-show gate.

### Added

- Every tool declares the lowest OAuth scope that can call it in
  `_meta.securitySchemes`. On the hosted server, a call that fails because the
  token was revoked or its scopes fall short returns
  `_meta["mcp/www_authenticate"]`, so a client such as ChatGPT can ask the coach
  to reconnect. See [docs/remote.md](./docs/remote.md#per-tool-scopes-and-re-authorization).
- Two prompts, `luca-plan-campaign` and `luca-plan-broadcast`, which take a
  campaign or broadcast through a dry run or preview before anything goes live.
- Server instructions, returned on `initialize`, naming the starting tools, the
  confirm rule, and how to treat lead-authored text.
- Cancelling a tool call now aborts the request it has in flight.
- `luca_book_call` takes an optional `bookingTypeId` and sends it with the
  booking. The API requires one for a `google_calendar` booking, so that
  provider could not be booked through the tool before.
- Two tools: `luca_learning_ab_tests_list` and `luca_learning_ab_tests_get`
  read the coach's A/B tests and per-variant results. Creating, running, and
  adopting a test stay in the Luca app.
- Four channel tools under the new `channels:read` API-key scope, granted from
  `luca:read` up: `luca_channels_list` and `luca_channels_get` read the coach's
  connected accounts with their status and health, `luca_channels_catalog`
  says which channels can be connected yet, and `luca_channels_features` says
  what each provider supports. Connecting, pausing, and repairing an account
  stay in the Luca app.
- The 15 task tools declare an `outputSchema`, so a client can read their
  `structuredContent` without guessing its shape.
- `createRemoteResponder` in `@setluca/mcp/remote` returns the remote handler as
  an Effect, for a host that runs its own Effect program around each request.
  `createRemoteHandler` still returns a plain fetch handler.
- `createLocalRateLimits` in `@setluca/mcp/remote` builds the in-memory
  limiters, and `createRemoteHandler` and `createRemoteResponder` take them as
  an optional `rateLimits`, so a host can keep one set across requests.

### Changed

- A tool call stops after 45 seconds in total, retries and waits included, and
  each attempt still stops after 30. A write that times out says its outcome is
  unknown and names the idempotency key that makes a second send safe. The
  timeout error carries the last 429 or 5xx the call saw.
- A 429, 502, 503, or 504 retries even when its body is HTML or plain text, and
  honors `Retry-After`. It used to fail as a decode error.
- A paged list that stops early keeps the pages it fetched and leads with a
  `warning` that says the list is incomplete and how to fetch the rest. It
  stops when a page fails or can't be read, when the server repeats a cursor
  or sends an empty page with one, or after 120 seconds in total. A later page
  refused with 401, or 403 for a missing scope, fails the whole call instead,
  so the client gets the challenge that sends it back through sign-in.
- Lead-authored text is marked untrusted per operation instead of only on
  reads, so a write that returns lead text is framed too. 51 operations are
  framed, among them every booking route that returns the invitee's
  cancellation reason (`luca_bookings_list`, `luca_bookings_get`,
  `luca_bookings_create`, `luca_bookings_update`, `luca_bookings_cancel`,
  `luca_bookings_lifecycle_attention`, and
  `luca_bookings_lifecycle_resolution`), `luca_bookings_needs_outcome`,
  `luca_analytics_ghosted_leads`, and the five lead writes that echo the lead
  record back: `luca_leads_create`, `luca_leads_update`,
  `luca_leads_import_preview`, `luca_leads_import_apply`, and
  `luca_leads_identities_attach`. Those five now list `full_content` as their
  data sensitivity. `luca_book_call`, `luca_reschedule_call`, and
  `luca_analytics_deep_dive` are framed as well.
- A task tool that returns partial results fails the whole call when the API
  answers 401, or 403 with `scope_required` or `needs_scope`, so the agent
  sees a credentials problem instead of a missing section. This covers the
  three analytics task tools, `luca_close_call_loop`, the explanations of
  `luca_triage_inbox`, and the guest links of `luca_reschedule_call`. Other failures still come back as a section error.
- `luca_book_call` and `luca_reschedule_call` skip the availability check when
  the call carries an `idempotencyKey`, so a retry of a booking that went
  through reaches the API's replay instead of reporting the slot taken.
  `luca_book_call` sends `provider` with the booking; `luca_reschedule_call`
  uses it only for the availability check and keeps the booking's provider.
- `luca_book_call` with a `bookingTypeId` checks the slot against that booking
  type's own schedule instead of the calendar provider's free time. An
  availability check refused with 401, or 403 for a missing scope, fails the
  call instead of booking unchecked.
- `luca_close_call_loop` says what filing starts: no-show recovery, a call
  summary that can sync to the CRM, and a CRM deal-stage update.
- The workflow prompts point at the task tools, such as
  `luca_morning_report` and `luca_draft_reply`, instead of the raw operations.
- Completion suggestions match the typed prefix in any case.
- `luca-rescue-silent-leads` applies its `days` window to the conversation
  list step, not only to the heading.
- `luca_analytics_deep_dive` no longer requires `question`.
- `luca_close_call_loop` reports a failed call-event lookup as
  `feedbackError`. It used to read as "no call event for this booking".
- A failed resource read answers with a JSON-RPC error: resource-not-found for
  a missing record, an invalid request carrying the same
  `mcp/www_authenticate` challenge a tool error carries for a refused token or
  missing scope, and an internal error for anything else.
- An API response that is not JSON is reported by its length. The error no
  longer quotes the body, text no Luca schema shaped.
- Calls to the Luca API refuse to follow redirects, so a key or token is never
  sent to a host the config did not name.
- The hosted server:
  - checks an OAuth token within 5 seconds and answers 503 if it cannot;
  - treats only a 401 from the token check as a refused token, so a misrouted
    or overloaded API no longer sends every client back through sign-in;
  - limits each bearer token to 60 requests a minute, so coaches who
    share an address no longer share a budget, and also limits requests with
    a token to 600 a minute per address, so made-up tokens run out too;
  - limits requests without a token to 600 a minute per address;
  - refuses a token over 4,096 characters, or an OAuth token that is not
    three base64url segments, with 401 `invalid_token` and no API call;
  - leaves `scope` out of an `invalid_token` challenge, so a client that
    reconnects asks for the scope it had rather than a lower one;
  - answers 429 with "Too many requests";
  - reads the client address from `CF-Connecting-IP` only and ignores
    `X-Forwarded-For`, which any client can set;
  - answers 500 to every request when a production deploy is missing any of
    its three rate-limit bindings, or when `MCP_PUBLIC_ORIGIN` is not an
    http(s) origin with no path;
  - serves its discovery documents to any origin, CORS preflight included.
- The package no longer depends on Zod directly.
- Tool input schemas now advertise closed objects
  (`additionalProperties: false`) and keep each field's format, title, and
  description.
- The docs describe Luca as a DM sales platform.
- The hosted Worker reads `LUCA_AUTH_HEADER` and `LUCA_REQUEST_TIMEOUT_MS` with
  the stdio parser. `bearer` now works there, and an unknown value answers 500
  instead of sending keys in a header the API ignores.
- The `WWW-Authenticate` challenge on a tool error now carries
  `realm="luca-mcp"`, like the transport's 401.
- A tool call missing a path parameter fails as a tool input error before any
  request is sent.
- Prompts no longer use em dashes, and every workflow prompt ends with the same
  safety rules.
- A task tool's read-only, confirm, and untrusted-content flags now come from
  the operations it composes, so a task tool cannot claim to be safer than the
  routes it calls.
- Cancelling a resource read aborts the request it has in flight.
- A write that needs an idempotency key and gets none now mints a fresh key
  each time the call runs, rather than once per built request.
- A cancelled tool call is logged with `outcome: "interrupted"`.
- Each tool's `x-luca-redacted-fields` list now comes from the API's
  `sensitive()` markers at generation time instead of a hand-written list, and
  `redaction:check` is gone. The lists did not change.
- **`luca_reschedule_call` checks the booking's own schedule.** It reads the
  booking first and checks the new time against the slots of its booking type,
  or the provider calendar when the booking has no booking type or cannot be
  read.
- **More routes frame lead-written text as untrusted.** CRM rows, broadcast
  recipients, campaign enrollments, and integration sync records now carry the
  untrusted-content marker and `full_content` data sensitivity.
- **`luca_rescue_silent_leads` rejects empty lead ids.**

### Fixed

- The hosted server logs `mcp.token_verification_unavailable`, with the error
  message and no token, when the token verifier cannot answer and the request
  gets a 503.
- Resource registration shares one read path for fixed and templated URIs.

## [0.2.1] - 2026-08-22

### Added

- `docs/scopes.md`, a generated map between the two scope vocabularies. Tools
  declare API scopes (`leads:read`); OAuth clients ask for capability scopes
  (`luca:draft`). The new reference says which one grants which, how many tools
  each tier reaches, and what to ask for when a call returns 403.
- `docs/prompts-and-resources.md`, a generated reference for all 7 prompts and
  5 resources. Previously only the 198 tools had one.
- `docs/errors.md`, covering the six error types, which failures the server
  retries for you, and what each API error code means.
- `server.json` now declares the hosted Worker under `remotes`, so a client
  browsing the MCP registry can find `https://mcp.setluca.com/mcp` instead of
  only the stdio package.
- The changelog ships in the npm tarball, so the package page carries it.

### Changed

- `docs:generate` now emits three files instead of one, and fails when a tool
  needs an API scope no OAuth tier grants.

## [0.2.0] - 2026-08-21

The first release with a hosted server. Everything below is one version's worth
of change, so read the breaking section before upgrading.

### Breaking

- **The registry name moved** from `io.github.leonardomso/luca-mcp` to
  `io.github.setluca/luca-mcp`. A client that pinned the old name keeps
  resolving 0.1.1 and will not see this release. Re-add the server under the new
  name. The npm package name, `@setluca/mcp`, did not change.
- **`destructiveHint` now reflects what a tool does.** Task tools previously
  advertised `destructiveHint: false` across the board, including
  `luca_approve_and_send` and `luca_rescue_silent_leads`, which message real
  leads. Both now report `true`. A client configured to auto-approve
  non-destructive tools will start prompting for these.
- **The protocol revision moved to `2026-07-28`.** Clients on an older revision
  negotiate down, but tool titles and completions need the newer one.

### Added

- 198 tools, up from 67: 183 one-per-route operations plus 15 task tools.
  Analytics, call events, cadences, knowledge, memory, insights, and reports are
  all reachable now, and booking coverage is complete.
- Task tools, which compose several operations behind one intent-level call.
  `luca_triage_inbox`, `luca_close_call_loop`, and `luca_rescue_silent_leads`
  are the ones worth starting with. Set `LUCA_TOOLSET=tasks` to register only
  these plus capability discovery, which keeps a small context window usable.
- The hosted server at `https://mcp.setluca.com/mcp`, with OAuth. Six scopes,
  discovery endpoints under `/.well-known/`, and no API key to paste. See
  [docs/remote.md](./docs/remote.md).
- Automatic retries. Network failures, timeouts, and 429, 502, 503, and 504
  responses are retried three times with jittered backoff, honouring
  `Retry-After` up to 10 seconds. A write is only replayed when it carries an
  idempotency key, so a retry can never file the same write twice.
- A per-request timeout, `LUCA_REQUEST_TIMEOUT_MS`, defaulting to 30 seconds. A
  hung connection used to block a tool call indefinitely.
- 7 prompts and 5 resources, including `luca-weekly-review` and
  `luca-rescue-silent-leads`, plus argument completions for enumerable fields.
- Workspace overrides. `workspaceId` and `workspaceSlug` on every tool let one
  organization API key work across workspaces.
- Redaction markers. A tool whose output may arrive blanked for a
  `redacted`-tier key now says so in its output schema, under
  `x-luca-redacted-fields`.
- `mcp.tool.called` structured logs, one line per call with the tool name,
  toolset, outcome, and duration.

### Fixed

- `luca_close_call_loop` no longer loses the revenue write when the attendance
  write fails. Each half is filed independently and reports its own failure.
- Pagination is derived from the response schema instead of guessed from the
  tool name. The old heuristic was wrong for 14 tools: 12 that do not paginate
  were auto-paginated, and `conversations.messages` and `analytics.insights`
  were not paginated when they should have been. `conversations.messages` also
  uses `before` rather than `cursor`, which the paginator now reads.
- Every tool has a written title. All 159 used to read `"Luca " + id`, which
  told a client nothing its name did not already say.

## [0.1.1] - 2026-07-10

### Added

- npm trusted publishing and an automated MCP registry listing, so a tag
  publishes to both without a human holding a token.
- A titled GitHub release on every `mcp-v*` tag.

### Changed

- The README is written for coaches and agents rather than contributors, and
  carries a copy-paste setup prompt.

## [0.1.0] - 2026-07-10

First public release. 67 API-key-safe tools over the Luca public API, shipped as
a stdio server on npm.
