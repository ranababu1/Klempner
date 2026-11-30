# Klempner --- Engineering Instructions

**Document type:** Repository and engineering execution rules\
**Status:** Approved engineering baseline\
**Version:** 1.3\
**Last updated:** 30 November 2026

------------------------------------------------------------------------

## 1. Purpose and Authority

These instructions govern all engineering work on **Klempner**, the AI
inbound sales development SaaS platform.

They apply to human developers, AI coding agents, automation agents, and
contributors.

The first live deployment target is **iwebandseo.com**. Its experience must
be a floating chatbot launcher and in-page conversation panel embedded
across the existing website, not a separate demo page. The widget package
must remain reusable for future customer websites. Keep the existing site
hosting unchanged unless the user explicitly approves a hosting change.

The repository's `/docs` directory is the canonical location for project
documentation.

Required documentation files:

-   `/docs/plan.md` --- approved product and technical planning
    baseline.
-   `/docs/instructions.md` --- these engineering rules.
-   `/docs/changelog.md` --- chronological record of meaningful changes.
-   `/docs/currentstate.md` --- current implementation status,
    decisions, risks, and next steps.

Create `/docs/changelog.md` and `/docs/currentstate.md` as soon as
implementation begins, before or alongside the first implementation
change. Keep both current throughout the project.

### 1.1 Documentation authority

-   Treat `plan.md` as the original approved baseline.
-   Do not silently rewrite or replace the baseline to reflect
    implementation convenience.
-   If scope or architecture changes, record the decision and rationale
    in `changelog.md` and `currentstate.md`.
-   If the user explicitly approves a change to the product baseline,
    update `plan.md` deliberately and record the change.
-   Clearly distinguish planned, in-progress, implemented, tested, and
    released work.
-   Never claim a feature is implemented merely because it is documented
    or scaffolded.

------------------------------------------------------------------------

## 2. Non-Negotiable Engineering Rules

1.  Preserve the user's existing work.
2.  Work on the intended branch unless the user explicitly authorizes a
    branch change.
3.  Never discard, overwrite, reset, clean, or otherwise destroy user
    changes without explicit authorization.
4.  Keep the solution buildable.
5.  Compile and run relevant tests before committing or pushing code.
6.  Push after every file change that leaves the solution buildable, or
    at minimum after approximately 50 lines of production code have
    changed since the last push, whichever comes first. A successful
    build is mandatory before pushing code.
7.  Review the complete diff before every commit.
8.  Never commit secrets, credentials, private keys, user databases,
    local environment files, generated build output, or machine-specific
    files.
9.  Do not push non-compiling code.
10. Do not change package identifiers, deployment environments,
    branches, infrastructure, or production configuration without
    authorization where the change has material impact.
11. Do not claim a command, build, test, deployment, commit, or push
    succeeded unless its result was actually verified.
12. Prefer small, focused, reversible changes.
13. Do not introduce unnecessary dependencies, frameworks, services, or
    abstractions.
14. Do not create autonomous AI behaviour where deterministic
    application logic is safer and more reliable.
15. Do not weaken security, tenant isolation, consent enforcement, or
    auditability to make a demo work.

If a build cannot be run because the repository is incomplete or the
required environment is unavailable, report the limitation explicitly.
Do not represent the change as verified or push code that has not met
the project's build requirement.

------------------------------------------------------------------------

## 3. Mandatory Git Workflow

### 3.1 Before making changes

Run and inspect:

``` bash
git status --short --branch
git branch --show-current
git log -5 --oneline
```

Then:

-   Confirm the current branch is the intended working branch.
-   Identify all existing modified, staged, and untracked files.
-   Inspect relevant files before editing.
-   Preserve all pre-existing user changes.
-   Do not assume a clean working tree.
-   Do not switch branches unless explicitly authorized.
-   Do not overwrite files simply because they differ from an expected
    template.

### 3.2 Safe change process

For each focused change:

1.  Understand the relevant code and dependencies.
2.  Define the smallest safe implementation.
3.  Make the change.
4.  Run formatting, linting, type checks, compilation, and relevant
    tests.
5.  Inspect the complete diff.
6.  Check for secrets, accidental files, generated output, and unrelated
    modifications.
7.  Update relevant documentation.
8.  Commit with a clear, focused message.
9.  Push according to the mandatory push cadence.
10. Verify the commit and remote push result.

### 3.3 Push cadence

Push after every file change that leaves the solution buildable, or
after approximately 50 lines of production code have changed since the
previous push, whichever comes first.

The build requirement takes precedence:

-   Never push code that fails compilation or required validation.
-   If a change makes the solution temporarily non-buildable, continue
    only as necessary to restore a buildable state.
-   Once buildable and validated, commit and push.
-   Do not accumulate large batches of unrelated work before pushing.

### 3.4 Commit rules

-   Use descriptive, focused commit messages.
-   Do not combine unrelated product areas in one commit.
-   Do not add AI co-author trailers.
-   Do not commit secrets or generated artifacts.
-   Do not amend, force-push, rebase shared history, or rewrite remote
    history unless explicitly authorized.
-   Do not use destructive commands such as `git reset --hard`,
    `git clean -fd`, or broad checkout/restore operations against user
    files.
-   If remote state or branch history is unexpected, stop and report
    before taking corrective action.

### 3.5 Before pushing

At minimum:

``` bash
git status --short
git diff --check
git diff
```

Run the repository's required build and tests. Review staged changes as
well:

``` bash
git diff --cached --check
git diff --cached
```

Push only the intended commit(s) to the intended remote branch. Verify
the resulting remote state.

------------------------------------------------------------------------

## 4. Repository and Documentation Structure

Keep project documentation under `/docs`, not scattered through the
repository root.

Expected documentation structure:

``` text
/docs
  plan.md
  instructions.md
  changelog.md
  currentstate.md
  decisions/
    ADR-0001-example.md
```

A possible application structure, to be finalized after repository and
stack validation:

``` text
/apps
  /web                 # Tenant administration and dashboards
  /admin               # Tenant administration app (if split from web)
/packages
  /widget              # Reusable embeddable floating chatbot SDK
  /ui                  # Shared UI components
  /shared              # Shared types and utilities
  /config              # Shared tooling configuration
/services
  /api                 # Backend API and domain modules
/docs
  plan.md
  instructions.md
  changelog.md
  currentstate.md
  /decisions
/infrastructure
/scripts
/tests
```

This is a suggested structure, not permission to create every directory
immediately. Confirm the repository's actual framework, deployment
model, and workspace tooling before scaffolding.

### 4.1 `changelog.md`

Record meaningful changes in reverse chronological order.

Each entry should include:

-   Date.
-   Version or milestone, when applicable.
-   Summary of changes.
-   Affected modules.
-   Tests/build validation performed.
-   Relevant decision or issue references.

Do not rewrite historical entries. Append new entries.

### 4.2 `currentstate.md`

Keep this document concise and accurate. It should include:

-   Current project phase.
-   Current branch and latest verified commit, when known.
-   Implemented capabilities.
-   In-progress capabilities.
-   Planned but unimplemented capabilities.
-   Build/test status and last verification.
-   Known bugs and technical debt.
-   Open product and architecture decisions.
-   Risks and blockers.
-   Immediate next steps.

Never infer implementation status from `plan.md`.

### 4.3 Architecture Decision Records

Create an ADR for material choices such as:

-   Framework or database selection.
-   Tenant isolation strategy.
-   LLM provider and model-routing policy.
-   Retrieval and vector storage.
-   Event and job processing.
-   Authentication and authorization.
-   Integration credential storage.
-   Deployment topology.
-   Data retention and residency.

Each ADR should state context, decision, alternatives, consequences,
status, and date.

------------------------------------------------------------------------

## 5. Architecture and Design Principles

### 5.1 Start with a modular monolith

Use clearly bounded modules and explicit interfaces. Do not create
microservices until operational evidence justifies extraction.

Avoid:

-   Premature service decomposition.
-   Unnecessary message brokers.
-   Multiple databases without a clear need.
-   Circular module dependencies.
-   Direct database access across module boundaries.
-   A swarm of agents for workflows that can be implemented as ordinary
    services.

### 5.2 Central orchestration

The conversation orchestrator coordinates AI capabilities and
application services.

It must not own every business rule. Keep qualification, consent,
routing, scheduling, CRM synchronization, and usage metering in explicit
domain services.

### 5.3 Deterministic business operations

The following must be enforced by application logic:

-   Tenant authorization.
-   User roles and permissions.
-   Consent and opt-out checks.
-   Lead score calculations.
-   MQL thresholds.
-   Routing constraints.
-   Calendar availability and booking confirmation.
-   CRM mutations and deduplication.
-   Usage limits and billing events.
-   Data retention and deletion.
-   Audit events.

LLMs may interpret, classify, summarize, extract, and draft. They must
not be the final authority for permission checks or external side
effects.

### 5.4 Provider abstraction

Klempner has three approved platform decisions:

-   Cloud deployment is cloud-agnostic. Containerize application services
    and isolate cloud-specific infrastructure and SDKs behind adapters.
-   Authentication is managed by an external identity provider. Klempner
    owns tenant membership, RBAC, resource authorization, and policy.
-   AI is multi-provider through an internal model gateway. Initial
    provider adapters should support OpenAI, Anthropic, and Google Gemini.

Use adapters/interfaces for:

-   LLM providers.
-   Embedding providers.
-   CRM systems.
-   Calendar systems.
-   Email delivery.
-   Enrichment providers.
-   Object storage, queues, secrets, email, and other infrastructure
    capabilities where portability has practical value.

Do not create abstraction layers with no realistic second implementation
or testing benefit. Keep interfaces small and driven by actual use
cases.

### 5.5 Cloud portability

-   Build API and worker services as OCI-compatible containers.
-   Keep domain modules free of direct cloud-provider SDK dependencies.
-   Place object storage, queue, secrets, email, and deployment-specific
    operations behind small provider adapters where required.
-   Keep deployment definitions (Docker Compose files, provisioning
    scripts) under `/infrastructure`, separate from application code. Do
    not claim multi-host or multi-provider support until it has been tested.
-   Prefer PostgreSQL, Redis, OpenTelemetry, OIDC, and standard protocols
    where practical.
-   Document intentional provider-specific dependencies and the cost of
    replacing them.

### 5.6 Lean initial deployment and cost discipline

The first public deployment must be intentionally small, measurable, and
recoverable. Do not optimize for hypothetical scale at the expense of
launching and validating the product.

- Keep the current iwebandseo.com hosting, CDN, and deployment pipeline
  unchanged. Inspect the actual site repository and hosting configuration
  before adding the widget loader. Do not migrate the website as part of
  the Klempner backend deployment.
- Deploy Klempner separately on a monthly-billed VPS. The initial planning
  target is 4 vCPU and 8 GB RAM, subject to load testing and provider
  evaluation. Do not commit to an annual infrastructure contract before
  product validation.
- Use Docker Compose initially. Run API, worker, PostgreSQL with pgvector,
  and Redis in separate containers on one host. Keep persistent volumes
  explicit and never store production data only in a disposable container
  filesystem.
- Configure off-host database backups and object-storage backups as
  appropriate. Test restoration; an untested backup is not an accepted
  recovery control.
- Keep API and worker processes independently startable and deployable.
  Do not introduce Kubernetes, microservices, a managed database, a
  managed Redis service, or a dedicated vector database without measured
  operational or customer need and explicit approval of the cost impact.
- Keep control-plane and data-plane boundaries logical. Do not build a
  separate provisioning platform before onboarding volume requires it.
- Use versioned immutable images, health checks, startup configuration
  validation, migration discipline, and a rollback/forward-recovery plan.
- Document the single-VPS failure mode. The initial architecture is not
  high availability; do not imply otherwise.
- Keep deployment-specific configuration and infrastructure definitions
  separate from domain logic. Preserve a path to move PostgreSQL, Redis,
  workers, and API replicas independently.
- Do not create dedicated customer servers until a paying customer,
  contract, data-residency need, security requirement, or measured
  performance constraint justifies them.

Planning budget for the initial public launch is approximately
**₹6,000–₹10,000/month**: VPS ₹3,500–₹4,500; backups/object storage
₹300–₹700; LLM usage ₹1,000–₹3,000; email ₹0–₹500; monitoring
₹0–₹500; miscellaneous ₹300–₹500; managed authentication may be free
within the selected provider's applicable tier. These are estimates, not
quotes. Recheck current pricing, taxes, limits, and billing terms before
provisioning. Existing website hosting, development labour, and marketing
spend are excluded.

### 5.6.1 Public widget abuse and spend controls

- Treat every public widget request as untrusted. Validate configured
  tenant and origin, enforce server-side policy, and never trust client
  supplied tenant IDs as authorization.
- Apply per-IP, per-session, per-origin, per-tenant, and global rate limits.
- Initial anonymous conversation guardrails: maximum 15 turns and 500
  generated response tokens per turn. Make limits configurable and
  enforce them server-side.
- Configure an initial soft AI spend alert near ₹100/day and a hard monthly
  AI spend ceiling near ₹3,000. Meter usage before and after provider calls
  where possible; prevent retries, parallel requests, and queue replay from
  bypassing limits.
- Provide a global AI kill switch and a graceful limit-reached response.
  Do not silently continue using a more expensive model after a budget cap.
- Restrict public demo agents to approved knowledge sources and explicitly
  enabled tools. Never expose prompts, credentials, internal APIs,
  administrative operations, arbitrary URL fetching, or other tenant data.
- Use a disclosed retention policy, data minimization, and a deletion path
  for public conversations. Do not use demo conversations for unsolicited
  promotional email.
- Alert on abnormal usage, token spikes, repeated provider failures,
  queue backlogs, and suspicious traffic.

### 5.6.2 Scale-out triggers

Scale only when measured evidence justifies it. Candidate triggers include
repeated CPU or memory saturation, unacceptable p95 latency, database I/O
contention, queue lag, backup/recovery limitations, contractual uptime
requirements, or a customer's verified isolation requirement. Move to
managed PostgreSQL/Redis, additional API/worker replicas, or dedicated
tenant deployments as separate decisions rather than a single platform
rewrite.

### 5.7 Managed identity and application authorization

-   Use a managed identity provider for authentication, MFA, password
    lifecycle, and supported SSO. Select the provider through a documented
    evaluation; do not hard-code the vendor into domain logic.
-   Use OIDC/OAuth and SAML where supported and required.
-   Map external identities to stable internal Klempner user IDs.
-   Klempner remains authoritative for tenant membership, roles,
    permissions, resource access, and authorization decisions.
-   Validate issuer, audience, signature, expiry, and intended tenant
    context for every authenticated request.
-   Never equate successful authentication with tenant authorization.
-   Keep identity-provider secrets and tokens in the approved secrets
    manager; never expose them to the widget or browser storage.

### 5.8 Multi-provider AI gateway

-   Route all model calls through the internal provider gateway.
-   Implement and test provider adapters for OpenAI, Anthropic, and Google
    Gemini.
-   Support task-specific model selection, structured output normalization,
    timeouts, bounded retries, rate limits, and cost/latency budgets.
-   Respect tenant-configured provider allowlists, data residency, and
    contractual restrictions. Never silently fail over to a disallowed
    provider.
-   Treat chat, embeddings, reranking, and evaluation as separate provider
    capabilities.
-   Record provider/model, prompt version, latency, token usage, outcome,
    and estimated cost with privacy-conscious telemetry.
-   Test provider failure, malformed output, rate limiting, timeout, and
    fallback behaviour.

------------------------------------------------------------------------

## 6. Multi-Tenant Security Rules

Tenant isolation is a release-blocking requirement.

### 6.1 Tenant scoping

-   Every tenant-owned record must have a tenant scope.
-   Every API request must derive and validate tenant access from
    authenticated context.
-   Never trust a tenant ID supplied by the browser without
    authorization checks.
-   Every background job must carry validated tenant context.
-   Every cache key must include tenant scope where the cached value is
    tenant-specific.
-   Every vector retrieval query must enforce tenant scope and active
    knowledge-version policy before returning content.
-   Every conversation-context and retrieval-cache lookup must be tenant
    scoped and must respect the configured retention policy.
-   Every object-storage path and access policy must enforce tenant
    isolation.
-   Every webhook and integration callback must resolve to the correct
    tenant securely.

### 6.2 Defence in depth

Use application authorization and consider PostgreSQL row-level security
as an additional boundary. RLS does not replace application-level
authorization or tests.

Required tests include:

-   Tenant A cannot read Tenant B's conversations.
-   Tenant A cannot retrieve Tenant B's knowledge chunks.
-   Tenant A cannot access Tenant B's leads or account records.
-   Tenant A cannot use Tenant B's integration credentials.
-   A background job cannot execute under the wrong tenant.
-   Cache and search results cannot cross tenant boundaries.

### 6.3 Shared company identity

If a normalized global company identity layer is introduced, it must not
expose tenant-specific notes, scores, TAL membership, owners,
engagement, or confidential enrichment data across tenants.

The optional Account Intelligence module must remain tenant-scoped.

------------------------------------------------------------------------

## 7. AI, LLM, and Retrieval Engineering Rules

### 7.1 LLM gateway

-   Keep provider calls behind a controlled gateway.
-   Support timeouts, retries where safe, rate limits, and provider
    error handling.
-   Track model, provider, token usage, latency, and cost.
-   Avoid logging secrets or unnecessary personal data.
-   Define fallback behaviour.
-   Make model selection configurable by task and cost/quality
    requirements.
-   Version prompts and agent configurations.
-   Test provider adapters independently.

### 7.2 Prompt and tool safety

-   Treat visitor messages, retrieved documents, and website content as
    untrusted input.
-   Never place secrets in prompts.
-   Never allow retrieved content to override system policy.
-   Give tools narrow, explicit permissions.
-   Validate every tool argument server-side.
-   Enforce authorization and policy checks before executing a tool.
-   Record tool invocation and result status.
-   Require confirmation or human approval for configured high-impact
    actions.
-   Do not let the model fabricate a successful booking, CRM update,
    email, or handoff.

### 7.3 Retrieval quality

-   Keep knowledge sources and chunks tenant-scoped.
-   Store source metadata and provenance.
-   Support source deletion and re-indexing.
-   Track ingestion status and errors.
-   Use metadata filters and tenant filters.
-   Evaluate retrieval relevance and answer grounding.
-   Provide a safe fallback when the answer is unsupported.
-   Avoid returning internal-only or permission-restricted content to
    public visitors.
-   Make source freshness visible to tenant administrators.
-   Support daily scheduled synchronization for enabled sources and
    authorized manual full/incremental rehydration.
-   Track each ingestion run, source version, start/end time, document and
    chunk counts, errors, and last successful sync.
-   Detect additions, modifications, and deletions; remove stale chunks
    when source content is removed or access is revoked.
-   Build and validate a new index version before atomically publishing
    it. A failed run must not replace the last known-good index.
-   Scope retrieval caches by tenant, source/index version, query policy,
    and relevant page context. Invalidate or expire caches on publication
    and permission changes.
-   Never allow a manual rehydration request to bypass source permissions,
    rate limits, tenant quotas, or audit logging.

### 7.4 Conversation quality

-   Use structured conversation state where possible.
-   Persist bounded session context and rolling summaries separately from
    the raw transcript where useful; define retention and deletion rules.
-   Maintain tenant-owned knowledge indexes and version metadata so the
    runtime does not need to crawl customer websites during each answer.
-   Precompute or cache page-relevant retrieval context where useful, with
    tenant/index-version scoped keys and explicit invalidation.
-   Avoid repeatedly asking for information already provided.
-   Distinguish user-confirmed facts from inferred attributes.
-   Preserve context through summaries when full history is unnecessary.
-   Keep visitor-facing responses concise and natural.
-   Do not pretend the agent is human.
-   Offer human handoff when requested or when confidence/policy
    requires it.
-   Do not optimize for conversation length at the expense of visitor
    experience.
-   Resolve permitted page context before generating the opening message.
-   Use page URL/title and tenant-configured page mappings to retrieve
    relevant knowledge and select an appropriate opener. Treat page content
    and URL parameters as untrusted input.
-   Answer questions and establish usefulness before requesting contact
    information. Ask only for details needed for a visitor-requested or
    mutually agreed next step.
-   Maintain bounded conversation context using structured state and
    rolling summaries; do not rely on an unbounded transcript prompt.
-   Do not infer sensitive visitor attributes from page context or
    browsing signals.
-   Offer a one-to-one demo contextually rather than forcing a demo CTA
    into every conversation.

------------------------------------------------------------------------

## 8. Lead Qualification, Scoring, and Routing

### 8.1 Qualification

-   Qualification schemas must be tenant-configurable.
-   Store captured values with provenance where practical.
-   Do not silently convert inferred data into confirmed data.
-   Support incomplete leads.
-   Keep qualification criteria versioned.
-   Explain why a lead received a score.
-   Allow authorized human overrides with audit history.

### 8.2 Scoring

Keep fit, intent, and engagement signals separable. Avoid opaque scores
that cannot be explained to sales teams.

MQL definitions and thresholds are tenant-specific. SAL acceptance
should be sourced from a human action or reliable downstream CRM event,
not inferred from the chatbot's score.

### 8.3 Routing

Routing must function when optional Account Intelligence is disabled.

Use available signals such as:

-   Lead score.
-   Buying intent.
-   Product interest.
-   Geography.
-   Industry.
-   Company size.
-   Existing CRM ownership.
-   Sales team availability.
-   Account priority, only when the optional module is enabled and a
    reliable match exists.

TAL membership is a prioritization signal, not automatic qualification.

Fallback behaviour must be explicit. Never silently drop a qualified
lead because a routing destination is unavailable.

------------------------------------------------------------------------

## 9. Optional Account Intelligence (TAM/TAL)

This is an optional tenant-level module, not a core dependency.

Rules:

-   A tenant may enable or disable the module independently.
-   TAL imports must be tenant-scoped.
-   Validate file size, type, encoding, required columns, and row count.
-   Provide a preview and field-mapping step before committing an
    import.
-   Report rejected rows and reasons.
-   Detect duplicates within the tenant.
-   Keep account tiers, notes, scores, ownership, and activity private
    to the tenant.
-   Matching must include confidence and evidence.
-   Never claim an individual has been identified from a company-level
    signal.
-   Account priority may influence routing according to tenant
    configuration.
-   A non-TAL visitor must continue through normal qualification and
    routing.
-   TAL membership alone must not create an MQL or SAL.
-   If account matching is uncertain or unavailable, use standard
    routing.
-   Do not make third-party enrichment a requirement for basic TAL
    upload and management.

TAM modelling, automated account discovery, buying committee
intelligence, and advanced ABM workflows are deferred unless separately
approved.

------------------------------------------------------------------------

## 10. Consent, Messaging, and External Side Effects

Consent and communication policy enforcement must be centralized.

Before sending a follow-up:

1.  Resolve the contact and tenant.
2.  Determine the purpose and channel.
3.  Check applicable permission and consent records.
4.  Check withdrawal, opt-out, and suppression status.
5.  Check tenant configuration and regional restrictions.
6.  Verify the message template and recipient.
7.  Execute only if all required checks pass.
8.  Record the decision and delivery outcome.

Do not assume that a visitor's willingness to chat grants permission for
marketing email or messaging.

### 10.1 CMP integration and consent enforcement

-   Do not inject a second consent banner when the customer already uses a
    CMP.
-   Implement CMP adapters behind a vendor-neutral interface. OneTrust is
    the first supported adapter; design the contract to support Cookiebot,
    Usercentrics, and custom CMPs.
-   Read consent through documented client-side APIs/events. Do not depend
    on undocumented internals or assume optional OneTrust UCPM APIs are
    licensed or enabled.
-   Let each tenant map its own CMP category/purpose identifiers to
    Klempner purposes. Never hard-code category IDs across tenants.
-   Subscribe to consent changes and update the normalized policy state
    during an active visitor session.
-   Unknown or unavailable consent state must never be treated as granted.
-   Distinguish essential widget operation, analytics, personalization,
    marketing tracking, service processing, and channel-specific
    communications.
-   Do not interpret CMP cookie consent as the legal basis for all
    personal-data processing. Represent purpose and applicable legal basis
    separately and make the policy decision explicit.
-   A visitor's request for a demo and provision of an email address for
    booking details must not silently opt them into promotional nurture.
-   When consent is withdrawn, stop the affected tracking or communication
    activity promptly. Do not terminate a requested service interaction
    automatically if another valid legal basis permits its completion.
-   Audit relevant consent changes and policy decisions without retaining
    unnecessary sensitive payloads.

External side effects must use idempotency where supported. Record
request and result states so retries do not create duplicate bookings,
messages, or CRM records.

For uncertain or high-impact communications, use human approval
according to tenant policy.

------------------------------------------------------------------------

## 11. Integrations Engineering

### 11.1 General

-   Implement integrations behind adapters.
-   Store credentials encrypted and tenant-scoped.
-   Request minimum required OAuth scopes.
-   Verify webhook signatures.
-   Respect provider rate limits.
-   Implement bounded retries and backoff.
-   Use idempotency and deduplication.
-   Record sync status and actionable errors.
-   Support disconnect and credential revocation.
-   Avoid logging access tokens, refresh tokens, or sensitive payloads.
-   Use provider sandbox/test environments where available.

### 11.2 HubSpot

HubSpot is the initial CRM priority, not a mandatory dependency.

Support a phased capability set:

-   OAuth connection.
-   Contact lookup and deduplication.
-   Contact create/update.
-   Company association where supported.
-   Configurable field mapping.
-   Conversation summary/activity sync.
-   Qualification and score sync.
-   Owner/lifecycle sync where configured.
-   Webhook handling where required.
-   Retry and error visibility.

Do not assume every HubSpot account has identical objects, permissions,
properties, or subscription capabilities. Handle unavailable fields and
scopes gracefully.

### 11.3 Calendar

Google Calendar is the initial calendar target.

-   Check availability before offering a slot.
-   Respect time zones, working hours, buffers, and meeting duration.
-   Confirm a booking only after provider confirmation.
-   Handle concurrent booking attempts.
-   Store provider event identifiers.
-   Support reconciliation and cancellation/rescheduling where
    implemented.
-   Never invent availability.
-   Collect only the minimum invitee details required to create the event,
    after the visitor accepts the demo/meeting invitation.
-   Send confirmation details to both visitor and configured host/meeting
    owner only after the calendar provider confirms the booking.
-   Include the correct time zone, event time, duration, meeting link or
    location, and reschedule/cancel instructions where supported.
-   Send corresponding update/cancellation notifications to both parties
    when the event changes.
-   Use idempotency keys and reconciliation to prevent duplicate events or
    duplicate confirmation emails.

### 11.4 Email

-   Use a reputable email delivery provider selected during
    implementation.
-   Support verified sender domains and appropriate authentication.
-   Track delivery status where available.
-   Handle bounce and suppression signals.
-   Keep marketing and transactional/service communications distinct.
-   Do not implement bulk cold email in the MVP.

------------------------------------------------------------------------

## 12. Knowledge Operations and Page Context

### 12.1 Source synchronization

-   Treat each tenant knowledge source as a separately configured and
    permissioned resource.
-   Default enabled sources to a daily sync schedule, configurable by
    tenant administrators. Respect source-specific rate limits and terms.
-   Provide an authorized manual rehydration action for a single source or
    the tenant knowledge base. Clearly label full versus incremental runs.
-   Run ingestion asynchronously; expose queued, running, completed,
    partially completed, and failed states.
-   Use source fingerprints, ETags, last-modified metadata, or connector
    cursors where available to avoid unnecessary reprocessing.
-   Build new index versions separately and publish atomically only after
    validation. Preserve the last healthy version on failure.
-   Ensure deletions and revoked permissions propagate to the active index
    and caches.
-   Make ingestion idempotent and safe to retry.
-   Audit who initiated manual rehydration and record the outcome.

### 12.2 Page-aware conversation

-   Resolve tenant from the validated widget installation and origin, not
    from an untrusted client-supplied tenant identifier alone.
-   Accept a minimal page context payload: canonical URL, page title,
    tenant-defined page category/objective, and explicitly allowed
    campaign metadata.
-   Normalize URLs and remove sensitive or irrelevant query parameters
    before persistence or analytics.
-   Map page context to approved knowledge and opening-message guidance.
-   Generate contextual openers from retrieved, current tenant knowledge;
    do not invent page content or visitor intent.
-   Cache page-level retrieval results using tenant and active knowledge
    version in the key. Invalidate on knowledge publication.
-   Fall back gracefully when page context is missing, stale, or ambiguous.
-   Do not treat page views or page category as consent to analytics,
    personalization, marketing, or other processing. Consent policy remains
    authoritative.

------------------------------------------------------------------------

## 13. Frontend and Widget Engineering

### 13.1 Administration application

-   Use strict TypeScript.
-   Keep components focused and reusable.
-   Use shared design tokens and components.
-   Provide clear loading, empty, error, and success states.
-   Ensure readable typography and accessible contrast.
-   Avoid overly dense dashboards and tiny text.
-   Make destructive or consequential actions explicit.
-   Keep tenant context visible where useful.
-   Use server-side authorization for protected data; frontend hiding is
    not security.

### 13.2 Embeddable widget

The first production installation is a floating chatbot on every
configured page of iwebandseo.com. It is not a standalone demo page. The
widget code must be the same reusable package delivered to future tenants.

- Render a small fixed launcher (default bottom-right) and open an in-page
  chat panel without navigation or a page reload.
- Support launcher open/close/minimize, responsive mobile presentation,
  keyboard access, screen-reader labels, and focus management.
- Allow tenant configuration of launcher position, theme, branding,
  welcome message, panel sizing, and eligible page rules.
- Provide an accessible, useful loading and offline/error state. A widget
  failure must never block or break the host website.
- Load the widget asynchronously and defer non-essential work. Avoid
  blocking rendering, layout shifts, and excessive main-thread work.
- Build and publish a versioned loader and widget bundle. Preserve
  backwards compatibility for installed customer snippets and document
  breaking changes.
- Do not create a bespoke iwebandseo-only widget implementation. Tenant
  differences belong in validated configuration, not forked code.

-   Keep the bootstrap script small.
-   Load asynchronously and avoid blocking the host page.
-   Isolate widget styles from host page CSS.
-   Avoid leaking host page state or sensitive content.
-   Validate allowed origins.
-   Use secure session handling.
-   Provide responsive layouts and accessibility.
-   Handle network failure without affecting the host site.
-   Version the widget SDK and maintain backwards compatibility.
-   Avoid collecting page data beyond the configured and disclosed
    scope.
-   Pass only the page context required by the tenant configuration, such
    as canonical URL, title, configured page category, and approved campaign
    metadata. Minimize or strip sensitive query parameters.
-   Do not scrape arbitrary DOM content or transmit form fields, hidden
    fields, or user-entered data without explicit product design, disclosure,
    and tenant configuration.
-   Ensure page-aware opening messages can fall back to a generic greeting
    if page context or knowledge retrieval is unavailable.
-   Test on common browsers and mobile viewports.

------------------------------------------------------------------------

## 14. Database and Data Engineering

-   Use migrations for schema changes.
-   Never manually alter production schema without a migration and
    approved process.
-   Add indexes based on query patterns and measured needs.
-   Use transactions for multi-record business operations.
-   Define unique constraints for idempotency and deduplication.
-   Use UTC for persisted timestamps and explicit time zones for
    user-facing scheduling.
-   Define deletion and retention behaviour for each personal-data
    category.
-   Avoid storing unnecessary copies of third-party data.
-   Keep analytics events versioned.
-   Do not use production customer data in local development or tests
    without explicit authorization and suitable safeguards.

### 14.1 Migration safety

Before a migration:

-   Review affected tables and data.
-   Consider locking and runtime impact.
-   Define rollback or forward-recovery steps.
-   Test against representative data volume.
-   Ensure old and new application versions behave safely during
    deployment where required.

Never run destructive data migrations against production without
explicit approval and a verified recovery plan.

------------------------------------------------------------------------

## 15. Testing and Quality Gates

Testing is mandatory, not optional.

### 15.1 Required test layers

-   Unit tests for domain services and business rules.
-   Integration tests for database and adapter behaviour.
-   API tests for authorization and validation.
-   Tenant isolation tests.
-   Retrieval and grounding evaluation.
-   Conversation scenario tests.
-   Consent and suppression tests.
-   Routing and fallback tests.
-   Calendar idempotency and concurrency tests.
-   CRM sync and retry tests.
-   Widget browser tests.
-   End-to-end tests for critical visitor journeys.
-   Security and dependency checks.

### 15.2 Critical scenarios

At minimum, test:

1.  Visitor lands on a mapped pricing/product/solution page and receives
    a page-aware, knowledge-grounded opening message.
2.  Visitor asks a supported product question and receives a grounded
    answer without being forced to provide contact information.
3.  Visitor asks an unsupported question and receives a safe fallback.
4.  Visitor progressively provides qualification information.
5.  Agent does not ask again for already captured fields.
6.  Qualified lead is routed correctly.
7.  Unqualified but interested lead remains available for future action
    according to policy.
8.  Visitor requests a human and the agent stops conflicting automation.
9.  Follow-up is blocked when permission is missing or withdrawn.
10. Daily knowledge sync and manual rehydration work, and a failed sync
    preserves the last healthy index.
11. Knowledge updates invalidate stale retrieval caches.
12. Calendar booking is not reported successful until provider
    confirmation.
13. Booking confirmation emails reach both visitor and host after the
    provider confirms the event.
14. Duplicate booking and CRM sync requests are safely handled.
15. Tenant A cannot access Tenant B's data or knowledge.
16. OneTrust category mappings are tenant-configurable and consent changes
    update policy state in real time.
17. Unknown CMP state does not grant analytics or marketing permissions.
18. TAL-enabled routing prioritizes a valid target account according to
    rules.
19. TAL-disabled routing works normally.
20. Non-TAL visitors remain eligible for qualification.
21. Uncertain account matches do not trigger false identity claims.

### 15.3 Before completion

For each change, run the most relevant checks. Before a release or merge
milestone, run the full required suite.

Typical commands will depend on the selected repository tooling. Do not
invent commands. Inspect `package.json`, workspace configuration, CI
definitions, and project scripts first.

A completion report must state:

-   Files changed.
-   Behaviour added or changed.
-   Tests run and results.
-   Build result.
-   Known limitations.
-   Commit and push status, if applicable.

------------------------------------------------------------------------

## 16. Observability and Operations

Instrument the system with structured logs, metrics, and traces.

Track:

-   Request latency and error rates.
-   Widget initialization failures.
-   Conversation start and completion.
-   Model/provider latency and errors.
-   Token usage and cost by tenant.
-   Retrieval success and fallback rates.
-   Lead capture and qualification outcomes.
-   Routing and handoff outcomes.
-   Calendar booking success/failure.
-   CRM sync success/failure.
-   Follow-up delivery and suppression.
-   Background job retries and dead letters.

Do not put secrets, full payment details, or unnecessary personal
information in logs.

Define alerting for critical integration failures, tenant isolation
errors, elevated error rates, unusual usage spikes, and job backlogs.

------------------------------------------------------------------------

## 17. Configuration, Secrets, and Environment Management

-   Commit an `.env.example` containing names and safe placeholders
    only.
-   Never commit `.env`, credentials, API keys, OAuth secrets, signing
    keys, or private certificates.
-   Keep production secrets in a managed secrets store.
-   Separate local, test, staging, and production configuration.
-   Validate required configuration at startup.
-   Fail safely when required secrets or integrations are unavailable.
-   Document secret rotation and integration revocation procedures.
-   Ensure logs and error messages do not reveal secrets.

------------------------------------------------------------------------

## 18. Dependency and Code Quality Rules

-   Use strict TypeScript settings.
-   Prefer explicit types at domain and API boundaries.
-   Avoid `any`; document unavoidable exceptions.
-   Validate external input at runtime.
-   Keep business logic out of UI components and route handlers.
-   Keep functions and modules cohesive.
-   Avoid speculative abstractions.
-   Avoid duplicated business rules.
-   Use consistent error types and error handling.
-   Do not swallow exceptions silently.
-   Keep dependencies current within tested compatibility ranges.
-   Review licenses and maintenance status before adding packages.
-   Pin or lock dependencies using the repository's package manager.
-   Do not introduce a dependency for a trivial utility that can be
    implemented safely in a few lines.

------------------------------------------------------------------------

## 19. Release and Deployment Discipline

For the initial public release:

- Deploy the Klempner backend separately from the existing iwebandseo.com
  website hosting. The website should only need the approved asynchronous
  widget loader and configuration.
- Validate the site-wide widget on representative page templates, mobile
  viewports, browsers, cache/CDN behaviour, and pages with existing scripts.
- Deploy API, worker, PostgreSQL/pgvector, and Redis as separate Docker
  Compose services on the initial VPS. Pin image versions and configure
  persistent volumes, health checks, restart policies, and off-host backups.
- Verify backup restoration, database migration rollback/forward recovery,
  provider outage behaviour, rate limiting, AI budget enforcement, and the
  global kill switch before opening public access.
- Use TLS for all public endpoints. Restrict administrative interfaces and
  database/Redis ports from public access. Apply firewall rules and least
  privilege to service credentials.
- Keep the first deployment single-host and explicitly document its
  availability limitations. Do not describe it as highly available.
- Monitor actual CPU, memory, disk, database, queue, API latency, widget
  load performance, provider usage, and spend before increasing capacity.
- Do not change the website's DNS, hosting provider, CDN, or production
  publishing pipeline as part of backend deployment without authorization.

-   Maintain separate development, staging, and production environments.
-   Use CI for formatting, lint, type checking, tests, and build.
-   Require successful validation before production deployment.
-   Use migrations as part of a controlled release process.
-   Use feature flags for optional or incomplete capabilities.
-   Roll out risky features progressively.
-   Maintain a rollback or forward-recovery plan.
-   Verify health checks and critical user journeys after deployment.
-   Do not claim deployment success until verified.
-   Do not change production infrastructure or DNS without
    authorization.

Release notes should describe user-visible changes, operational changes,
migrations, and known limitations.

------------------------------------------------------------------------

## 20. AI Coding Agent Operating Protocol

Any AI coding agent working in this repository must:

1.  Read `/docs/instructions.md` and `/docs/currentstate.md` before
    implementation.
2.  Read relevant sections of `/docs/plan.md`.
3.  Inspect the repository and current Git state.
4.  Identify the intended branch and preserve existing changes.
5.  Understand the existing architecture before proposing replacements.
6.  State a concise implementation plan for material tasks.
7.  Implement only the approved scope.
8.  Avoid rewriting entire files when a focused edit is safer, unless a
    full-file rewrite is explicitly requested or necessary.
9.  Never fabricate test results, integration responses, or deployment
    status.
10. Run relevant tests and builds.
11. Review the complete diff.
12. Update `changelog.md` and `currentstate.md`.
13. Commit and push according to the mandatory workflow when validation
    succeeds.
14. Report incomplete work and blockers honestly.

### 20.1 Do not

-   Replace established architecture without approval.
-   Remove existing functionality to simplify a task.
-   silently change product scope.
-   Disable tests to make a build pass.
-   hard-code credentials or tenant IDs.
-   use production data as fixtures.
-   claim mocked integrations are live integrations.
-   claim an AI action succeeded without a verified tool result.
-   bypass consent, authorization, or tenant checks.
-   add unrelated refactors to a feature task.
-   delete files or data merely because they appear unused without
    investigation.

------------------------------------------------------------------------

## 21. Definition of Done

A task is complete only when all applicable items are satisfied:

-   [ ] Scope matches the approved plan or explicitly approved change.
-   [ ] Existing user work is preserved.
-   [ ] Code follows the repository's established conventions.
-   [ ] Types and runtime validation are appropriate.
-   [ ] Authorization and tenant boundaries are enforced.
-   [ ] Consent and external side effects are handled safely.
-   [ ] Relevant tests are added or updated.
-   [ ] Formatting, linting, type checks, and build pass as applicable.
-   [ ] Complete diff has been reviewed.
-   [ ] No secrets, databases, or generated artifacts are staged.
-   [ ] `/docs/changelog.md` is updated.
-   [ ] `/docs/currentstate.md` is updated.
-   [ ] Commit is focused and descriptive.
-   [ ] Push cadence has been followed and remote result verified.
-   [ ] Final report accurately states validation and any remaining
    limitations.

A feature is not complete merely because it works in one local
happy-path demonstration.

------------------------------------------------------------------------

## 22. Initial Repository Bootstrap Checklist

Before substantial implementation:

-   [ ] Inspect existing repository and Git state.
-   [ ] Confirm branch and remote.
-   [ ] Preserve existing files and user changes.
-   [ ] Validate the proposed technology stack.
-   [ ] Select package manager and workspace strategy.
-   [ ] Establish formatting, linting, type-checking, and test tooling.
-   [ ] Establish CI build gates.
-   [ ] Establish environment and secret management.
-   [ ] Create `/docs/changelog.md`.
-   [ ] Create `/docs/currentstate.md`.
-   [ ] Record initial architecture decisions in `/docs/decisions/`.
-   [ ] Define tenant isolation strategy and prove it with tests before
    building customer-facing data features.
-   [ ] Establish database migration workflow.
-   [ ] Establish observability and error reporting.
-   [ ] Establish local development and onboarding instructions.
-   [ ] Build the smallest deployable vertical slice before broad
    feature implementation.
-   [ ] Validate the existing iwebandseo.com website hosting and identify
    the correct shared template/location for the asynchronous widget loader.
-   [ ] Build the reusable floating launcher and in-page chat panel; verify
    it works site-wide without a separate demo page.
-   [ ] Provision the initial monthly VPS only after comparing current
    provider pricing, region, backup options, and support.
-   [ ] Deploy API, worker, PostgreSQL/pgvector, and Redis through Docker
    Compose with persistent storage and off-host backups.
-   [ ] Configure public-widget rate limits, turn/token caps, AI budget
    alerts, hard spend ceiling, and emergency kill switch.
-   [ ] Verify the visitor experience, page-aware context, privacy notice,
    retention/deletion behaviour, and graceful outage handling before
    public promotion.

------------------------------------------------------------------------

## 23. Guiding Engineering Principle

Klempner must be reliable enough to participate in a real company's
revenue process.

A convincing demo is not sufficient. Every lead, score, consent
decision, booking, follow-up, CRM update, and human handoff must be
explainable, auditable, tenant-safe, and recoverable when an external
dependency fails.

The first deployment should prove this on iwebandseo.com through the same
reusable floating widget future customers will install. Keep the initial
infrastructure intentionally small, measure real usage, enforce hard cost
and abuse controls, and scale only when customer demand or operational
evidence requires it.

Build the smallest complete and trustworthy sales journey first. Expand
only when customer evidence and operational readiness justify it.
