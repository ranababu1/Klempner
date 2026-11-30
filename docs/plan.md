# Klempner --- Product Plan

**Document type:** Product and technical baseline\
**Status:** Approved planning baseline\
**Version:** 1.3\
**Last updated:** 30 November 2026\
**Product category:** AI inbound sales development platform

------------------------------------------------------------------------

## 1. Executive Summary

Klempner is a multi-tenant SaaS platform that helps B2B companies
convert website visitors into qualified sales opportunities.

It provides an intelligent, conversational AI sales agent that can
understand a company's products and services, answer visitor questions
using approved company knowledge, identify buying intent, progressively
qualify prospects, capture leads, coordinate follow-ups, manage
communication consent, book meetings, and route qualified opportunities
to the appropriate human sales representative.

Klempner is not positioned as a generic chatbot, customer-support bot,
or CRM replacement. It is an AI-powered inbound sales development and
conversion layer that works alongside a customer's existing CRM and
sales processes.

The primary business outcome is measurable improvement in qualified
pipeline: more relevant leads, higher MQL-to-SAL conversion, more
attended meetings, and better visibility into the journey from first
conversation to sales handoff. The default experience is consultative: the
agent uses the page a visitor is viewing and the tenant knowledge base to
start a relevant conversation, answers questions before requesting contact
information, and offers a one-to-one demo when the visitor signals interest.

The first live deployment will be on **iwebandseo.com**. Klempner will
appear as a floating chatbot launcher across the existing website, opening
an in-page chat panel without navigating the visitor to a separate demo
page. This deployment is both the first real tenant implementation and a
production-minded validation of the reusable widget that future customers
will embed on their own websites. The existing website hosting should remain
unchanged; the Klempner application backend will be deployed separately.

### Product thesis

> Turn every relevant website conversation into a better-qualified sales
> opportunity.

### Core principles

1.  **Revenue outcomes over conversation volume.** Measure success
    through qualified leads, accepted leads, meetings, and pipeline
    outcomes.
2.  **Useful without mandatory integrations.** A customer should be able
    to deploy the core agent before connecting a CRM, account list, or
    enrichment provider.
3.  **Human-supervised autonomy first.** The agent can handle configured
    tasks, but humans retain control over sensitive, consequential, or
    uncertain decisions.
4.  **Grounded answers.** Product claims and company-specific answers
    must be based on approved knowledge or clearly expressed
    uncertainty.
5.  **Deterministic business controls.** Consent, permissions, routing
    constraints, bookings, and CRM mutations must be enforced by
    application services, not left to free-form LLM output.
6.  **Tenant isolation by design.** Customer data, knowledge, prompts,
    configuration, conversations, and analytics must remain isolated.
7.  **CRM-agnostic, not CRM-independent.** The CRM remains the
    customer's system of record. Klempner provides intelligence and
    execution in front of it.
8.  **Optional account intelligence.** TAM/TAL features improve
    prioritization and routing when enabled, but are not required for
    the core product to work.
9.  **Context before capture.** Understand the current page and answer the
    visitor’s questions before asking for personal or contact information.
10. **Fresh, owned knowledge.** Maintain tenant-scoped, versioned knowledge
    indexes that can be refreshed automatically or manually.

------------------------------------------------------------------------

## 2. Product Vision and Positioning

### 2.1 Vision

Give every B2B company access to an always-available inbound AI sales
development agent that can engage prospects, understand needs, qualify
opportunities, and move the right conversations toward a human sales
team.

### 2.2 Positioning

**Category:** AI inbound sales development platform.

**Primary positioning statement:**\
Klempner is your website's AI sales team. It engages visitors,
understands their needs, qualifies opportunities, and helps convert
buying interest into sales conversations.

**Supporting message:**\
Turn every conversation into pipeline.

### 2.3 What Klempner is

-   An intelligent inbound sales agent.
-   A company-aware conversational interface.
-   A progressive lead qualification engine.
-   A workflow orchestration layer for follow-up, scheduling, and
    handoff.
-   A revenue conversion and performance measurement platform.
-   An integration layer that complements existing CRM and sales
    systems.

### 2.4 What Klempner is not in the initial release

-   A general-purpose customer support suite.
-   A CRM replacement.
-   A marketing automation replacement.
-   A bulk email or cold-outreach platform.
-   A full outbound AI SDR.
-   A generic website chatbot whose primary success metric is
    deflection.
-   A mandatory account-based marketing platform.

------------------------------------------------------------------------

## 3. Initial Market and Ideal Customer Profile

### 3.1 Initial market

The initial target market is **B2B SaaS companies**.

This segment is a strong starting point because website conversion,
product education, demo requests, qualification, and CRM-based sales
workflows are established business processes.

### 3.2 Initial ideal customer profile

The initial ICP should focus on companies that:

-   Sell B2B software or technology products.
-   Receive meaningful inbound website traffic.
-   Have a sales-assisted or demo-led conversion motion.
-   Have a defined sales qualification process.
-   Have an SDR, BDR, or sales team to receive qualified handoffs.
-   Have product, pricing, security, or implementation information that
    visitors commonly ask about.
-   Use or are willing to adopt a CRM.
-   Can measure leads, meetings, and pipeline outcomes.

Company size and traffic thresholds should be validated through customer
discovery rather than hard-coded into product eligibility.

### 3.3 Secondary segments

After validating the initial B2B SaaS use case, consider:

-   IT services and software development companies.
-   Technology consulting and digital transformation firms.
-   Fintech and financial technology providers.
-   Other B2B businesses with consultative or sales-assisted buying
    journeys.

Regulated and high-compliance segments may require additional controls
before broad rollout.

### 3.4 Buyer personas

  -----------------------------------------------------------------------
  Persona                 Primary need            Klempner value
  ----------------------- ----------------------- -----------------------
  VP / Head of Marketing  Improve inbound         More qualified leads
                          conversion and MQL      from existing traffic
                          volume                  

  VP / Head of Sales      Improve lead quality    Better-qualified
                          and response time       handoffs and meetings

  Revenue Operations      Consistent              Configurable workflows
                          qualification, routing, and measurable outcomes
                          and reporting           

  Demand Generation       Improve website         Contextual engagement
  Manager                 conversion              and lead capture

  SDR Manager             Reduce repetitive       Structured context and
                          discovery work          prioritization

  Founder / Growth Lead   Scale inbound without   Always-on inbound sales
                          proportionate headcount coverage
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Product Scope and Capability Model

Klempner consists of a core product and optional capability modules.
Optional modules must not become dependencies of the core conversation
and qualification journey.

### 4.1 Core product: AI Sales Development Agent

The core product must operate even when a tenant has no TAM/TAL, no
enrichment provider, and no CRM connection.

#### A. Website experience

-   Embeddable JavaScript widget.
-   Floating launcher displayed across tenant-configured pages, opening an
    in-page chat panel rather than navigating to a separate page.
-   Configurable launcher visibility, position, open/closed state, panel
    dimensions, branding, theme, greeting, and mobile presentation.
-   A reusable, independently versioned widget package; the first live
    installation is the iwebandseo.com site-wide widget.
-   The host website must remain usable if the widget script, API, or AI
    provider is unavailable.
-   Responsive desktop and mobile layouts.
-   Page-aware opening message based on the current page URL, title,
    configured page intent, and relevant indexed website knowledge.
-   Page-context mapping and per-page conversation objectives, with safe
    fallbacks when page context is unavailable.
-   Configurable agent name and transparent AI identity.
-   Conversation history within permitted retention settings.
-   Visitor-friendly lead capture.
-   Human handoff request.
-   Accessible keyboard and screen-reader behaviour.
-   Widget loading and failure states that do not block the host
    website.
-   Tenant-specific domain and origin allowlists.

#### B. Conversation intelligence

-   Natural, contextual, multi-turn conversations.
-   Session context and conversation memory within configured
    boundaries.
-   Intent detection and classification.
-   Product and service discovery.
-   Objection handling grounded in approved knowledge.
-   Contextual question selection.
-   Progressive information collection.
-   Consultative-first behaviour: answer the visitor’s questions and help
    them understand the offering before requesting contact details.
-   Context continuity across turns using a bounded conversation history,
    structured session state, and rolling summaries.
-   Context-aware opening prompts that reflect the visitor’s current page
    without pretending to know more about the visitor than available signals
    support.
-   Conversation summarization.
-   Multilingual support as a capability, with initial language coverage
    to be validated.
-   Clear uncertainty handling and escalation when knowledge is
    insufficient.
-   Configurable conversation objectives and guardrails.

The agent must not pretend to be human. It should identify itself as an
AI assistant and provide a clear path to a human representative.

#### C. Knowledge and retrieval

Initial supported knowledge sources:

-   Public website URLs and selected website sections.
-   Uploaded PDF, DOCX, text, presentation, and spreadsheet documents,
    subject to extraction validation.
-   Manually entered FAQs, product information, sales playbooks, and
    tenant-approved answers.
-   Connected knowledge sources through supported connectors as they are
    added.

Potential later sources:

-   Notion.
-   Google Drive.
-   Internal knowledge systems.
-   Additional document formats and content connectors.

Knowledge capabilities:

-   Tenant-scoped ingestion and indexing.
-   Source and document management.
-   Chunking and metadata.
-   Retrieval with source traceability.
-   Content refresh and re-indexing.
-   Source deletion and index cleanup.
-   Confidence-aware answer generation.
-   Prompt-injection and untrusted-content handling.
-   Knowledge freshness indicators.
-   Scheduled daily synchronization for configured sources, with per-source
    enablement and status.
-   Manual rehydration/re-indexing initiated by an authorized tenant admin,
    including full refresh and incremental refresh where the source permits.
-   Change detection for added, modified, and removed source content.
-   Versioned ingestion runs with logs, errors, counts, timestamps, and
    last-successful-sync visibility.
-   Safe index publication: build and validate a new index version before
    making it active; retain the previous healthy version if a refresh fails.
-   Retrieval caching and prefetching for common/page-relevant content,
    with tenant and knowledge-version scoped cache keys.

The agent must not invent product features, prices, guarantees,
compliance claims, or contractual commitments.

#### D. Lead capture and progressive qualification

-   Capture name, business email, company, role, and other
    tenant-configured fields.
-   Ask questions progressively rather than presenting a long form at
    the start.
-   Configure required and optional qualification fields.
-   Support custom questions and answer types.
-   Detect information already provided during the conversation.
-   Maintain structured lead attributes with provenance.
-   Distinguish observed, inferred, and user-confirmed information.
-   Allow incomplete leads to remain useful and actionable.

Potential qualification frameworks include BANT-inspired fields and
custom tenant-defined frameworks. MEDDIC-style fields may be supported
as configurable frameworks, not hard-coded assumptions.

#### E. Lead scoring and lifecycle

-   Configurable scoring criteria.
-   Separate fit, intent, and engagement signals.
-   Tenant-defined MQL thresholds.
-   Explainable score contributions.
-   Score history and reason codes.
-   Configurable lead lifecycle statuses.
-   MQL recommendation and qualification summary.
-   Human review and override.
-   Capture downstream sales acceptance where integrated.

MQL and SAL definitions vary by customer. Klempner must allow
tenant-specific definitions and must not assume that a high score
automatically means sales acceptance.

#### F. Follow-up

Initial scope:

-   Booking confirmation and operational emails to both the visitor and
    configured host/meeting owner after a booking is confirmed.
-   Email follow-up only.
-   Follow-up task creation.
-   Configurable templates and tone.
-   Contextual summaries and references to the prior conversation.
-   Scheduled follow-up with explicit permission and applicable consent.
-   Opt-out and suppression enforcement.
-   Retry handling and delivery status where supported.
-   Human approval for configurable categories of outbound messages.

Out of scope for MVP:

-   Autonomous cold outreach.
-   Bulk prospecting campaigns.
-   Unrestricted multi-channel outreach.
-   Unapproved messaging to contacts sourced from third parties.

#### G. Meeting scheduling

-   Google Calendar integration as the initial calendar target.
-   Availability lookup.
-   Configurable meeting duration and buffers.
-   Configurable meeting types and booking windows.
-   Time-zone-aware scheduling.
-   Meeting confirmation only after the calendar provider confirms the event.
-   Send booking details to both visitor and host/meeting owner, including
    time zone, meeting link/location, duration, and calendar details where
    supported.
-   Rescheduling and cancellation where supported, with corresponding
    update/cancellation emails to both parties.
-   Duplicate booking protection.
-   Booking status reconciliation.
-   Human handoff when scheduling cannot be completed.

Microsoft Outlook / Microsoft 365 calendar support is a later expansion
unless customer discovery establishes it as an MVP requirement.

#### H. Human handoff and routing

-   Configurable routing rules.
-   Route by product, geography, lead score, industry, company size, or
    other available attributes.
-   Default queue or fallback destination.
-   Human takeover request.
-   Conversation summary and qualification context for the receiving
    representative.
-   Assignment history.
-   Handoff status and response tracking.
-   No silent loss of a conversation when a destination is unavailable.
-   Configurable routing to a team, queue, or named owner when the
    relevant integration supports it.

Routing must work without account intelligence. It should use whichever
signals are available.

#### I. Consent and communication controls

Consent must be represented as structured, auditable data, not merely a
boolean checkbox.

Capture and manage, as applicable:

-   Purpose of processing.
-   Communication channel.
-   Consent or other applicable permission basis.
-   Consent wording/version presented.
-   Timestamp.
-   Source and collection context.
-   Relevant tenant and contact.
-   Withdrawal or opt-out event.
-   Suppression status.
-   Retention and deletion actions.

The system must distinguish the ability to process a conversation to
respond to a visitor from permission to send marketing communications.
Channel-specific rules must be enforced before follow-up.

CMP coexistence is a first-class requirement. Klempner must not inject a
second cookie banner when the customer already operates a consent management
platform (CMP). Initial integration should support a configurable client-side
adapter for OneTrust, with a vendor-neutral adapter contract for Cookiebot,
Usercentrics, and custom CMPs as subsequent connectors. Tenant administrators
map their CMP's configured categories/purposes to Klempner purposes; category
IDs must never be hard-coded globally. Klempner must react to consent changes
in real time and default unknown states to the more restrictive behaviour.

CMP cookie consent is not itself proof of the legal basis for every personal
data processing activity. The policy engine must separately evaluate
essential widget operation, analytics, personalization, marketing tracking,
service processing for a visitor-requested interaction, and channel-specific
communications. Rejecting analytics cookies must not automatically block a
visitor-requested service conversation where the applicable legal basis and
necessary widget operation permit it. Providing an email address to receive
a requested demo confirmation must not automatically subscribe the visitor
to marketing nurture. OneTrust deeper preference APIs may be optional and
license-dependent; the basic CMP adapter must not assume a Universal Consent
and Preference Management entitlement.

Legal requirements vary by jurisdiction and customer context. Product
controls should be configurable and reviewed with qualified counsel; the
platform must not claim that a configuration guarantees legal
compliance.

#### J. CRM integration

Initial priority: HubSpot.

Core integration capabilities:

-   OAuth-based connection where supported.
-   Tenant-scoped credentials and permissions.
-   Contact create/update with deduplication rules.
-   Company association where supported.
-   Lead or deal association where appropriate to the CRM model.
-   Activity and conversation summary sync.
-   Qualification fields and score sync.
-   Owner and lifecycle status sync where configured.
-   Webhook/event handling where supported.
-   Retry, idempotency, and integration error visibility.
-   Field mapping and conflict policies.
-   Disconnect and credential revocation handling.

The product must remain usable without a CRM connection. Salesforce and
Pipedrive are candidates for later integrations.

#### K. Analytics and reporting

Initial metrics:

-   Conversations started.
-   Engaged conversations.
-   Visitor-to-conversation rate where measurable.
-   Leads captured.
-   Leads qualified.
-   MQLs generated.
-   SALs accepted where CRM feedback is available.
-   Meetings booked.
-   Meetings attended where data is available.
-   Handoff rate.
-   Human takeover rate.
-   Qualification completion rate.
-   Knowledge fallback / unanswered question rate.
-   Conversion by page, product, and intent where tracking is available.
-   Agent usage and estimated AI cost.

Clearly distinguish platform-observed metrics from CRM-reported or
manually supplied outcomes. Do not imply pipeline attribution when the
required data is unavailable.

### 4.2 Optional module: Account Intelligence (TAM/TAL)

Account Intelligence is an optional tenant-level capability. It is not
required for the core product and must be disabled or absent without
affecting standard qualification, scoring, or routing.

Initial optional scope:

-   Upload a tenant's Target Account List (TAL) using CSV or Excel.
-   Validate, preview, and map uploaded columns.
-   Detect duplicate records within the tenant.
-   Store account name, domain, known identifiers, tier, priority,
    owner, and customer-defined attributes.
-   Allow manual edits and account removal.
-   Support account tiers such as Tier 1, Tier 2, and Tier 3.
-   Match a visitor to a known account only when supported by available
    and permitted signals.
-   Display match confidence and match evidence.
-   Use account priority as one routing signal.
-   Route to an assigned account owner or designated SDR when
    configured.
-   Preserve normal qualification for visitors who are not on the TAL.
-   Keep account membership, notes, scoring, ownership, and activity
    isolated per tenant.

Important behaviour:

-   TAL membership does not automatically make an individual a qualified
    lead or MQL.
-   A high-intent visitor outside the TAL must still be eligible for
    qualification and routing.
-   A Tier 1 account with low intent may receive priority review, but
    must not be misrepresented as a qualified opportunity.
-   Existing account ownership and open-opportunity context should be
    respected when that data is available through an authorized CRM
    integration.
-   Account matching is probabilistic when based on IP-to-company or
    similar signals. The UI must not claim certainty or identify an
    individual from a company-level signal.
-   Account Intelligence must be independently switchable per tenant.

Explicitly defer from MVP:

-   TAM universe modelling and market sizing.
-   Automated account discovery.
-   Advanced third-party enrichment.
-   Buying committee identification.
-   Account-level intent graphs.
-   Full ABM campaign orchestration.

### 4.3 Later capability: Revenue Intelligence

Potential later scope:

-   Conversation quality evaluation.
-   Objection analysis.
-   Qualification effectiveness analysis.
-   Lead acceptance feedback loops.
-   Conversion analysis by prompt/configuration.
-   Recommendations for improving qualification questions.
-   Account engagement trends.
-   Pipeline attribution and influenced-pipeline reporting when reliable
    CRM data is available.
-   Controlled experiments for conversation flows and agent behaviour.

Any cross-customer learning must be privacy-preserving, contractually
permitted, and designed so one tenant's identifiable data or
confidential content cannot be exposed to another tenant.

------------------------------------------------------------------------

## 5. Primary User Journeys

### 5.1 Tenant onboarding

1.  User creates a tenant/workspace.
2.  User configures company name, website, industry, and sales context.
3.  User chooses an agent identity, tone, and objective.
4.  User adds website URLs, documents, FAQs, and supported connected
    knowledge sources.
5.  System ingests and indexes the sources, reports ingestion quality, and
    publishes a validated active knowledge version.
6.  User configures daily sync schedules and can trigger manual
    rehydration for individual sources or the full knowledge base.
7.  User maps important website pages to page categories/objectives and
    previews contextual opening messages.
8.  User configures qualification fields and MQL criteria.
9.  User configures human handoff and fallback destination.
10. User optionally connects HubSpot and a supported calendar provider.
11. User tests the agent in a sandbox/preview.
12. User installs the widget using a generated snippet.
13. User verifies the live installation and domain allowlist.

### 5.2 Context-aware visitor-to-demo journey

1.  Visitor opens a tenant website page.
2.  The widget obtains the permitted page context, such as URL, title,
    configured page category, and approved campaign context. It does not
    scrape unrelated page content or collect unnecessary personal data.
3.  The widget initializes a permitted visitor session and sends the page
    context to Klempner.
4.  The orchestrator resolves tenant configuration and retrieves relevant
    page-specific knowledge from the tenant’s active knowledge index.
5.  The agent opens with a contextual, natural prompt that reflects the
    page and invites questions.
6.  The visitor asks questions; the agent answers from approved knowledge,
    provides source-grounded information where appropriate, and admits
    uncertainty when evidence is insufficient.
7.  The agent maintains conversation context and avoids asking for details
    already supplied.
8.  The agent explores needs through relevant questions without demanding
    contact information at the start.
9.  After addressing the visitor’s questions and understanding their
    needs, the agent asks whether they would like to schedule a one-to-one
    demo. The invitation should feel like a natural next step, not a forced
    conversion step. If the visitor declines, continue helping without
    repeatedly pushing the demo.
10. If the visitor accepts, the agent collects only the details required
    to identify the invitee and create the booking, checks real calendar
    availability, and presents valid slots in the visitor’s time zone.
11. The visitor selects a slot. Klempner creates the calendar event and
    treats the booking as confirmed only after provider confirmation.
12. Klempner emails the booking details to the visitor and the configured
    host/meeting owner.
13. The lead, conversation summary, consent context, and booking details
    are stored and synced to CRM if connected.
14. The sales representative receives the structured context and can take
    over the conversation when needed.

If the visitor does not want a demo, the agent can continue answering
questions or offer another configured next step. Contact capture is not a
precondition for receiving answers.

### 5.3 First live deployment: iwebandseo.com

The first public installation validates the product on a real website, not
on a separate landing page or a bespoke demo implementation.

1. A visitor opens any eligible page on iwebandseo.com.
2. The asynchronously loaded Klempner launcher appears in the configured
   corner of the viewport without blocking page rendering.
3. The visitor opens the launcher and sees an in-page chat panel. The URL
   does not change and the visitor remains on the page.
4. The widget sends the tenant identity, approved page context, and a
   short-lived session reference to the public widget API.
5. Klempner resolves the page context and relevant iwebandseo.com knowledge
   to create an appropriate opening message.
6. The agent answers questions using approved indexed content, handles
   uncertainty honestly, and progressively understands the visitor's need.
7. When appropriate, it offers a one-to-one conversation/demo and checks
   actual calendar availability before confirming a booking.
8. After the calendar provider confirms, Klempner sends the booking details
   to the visitor and host/sales owner.
9. The same widget package, loader contract, and backend APIs are reused
   when onboarding subsequent customer websites.

There is no separate Klempner demo page in this launch approach. A dedicated
product tour or sandbox may be added later if customer testing demonstrates
a need for it.

### 5.4 Optional TAL-aware journey

1.  Tenant enables Account Intelligence.
2.  Tenant uploads or syncs its TAL.
3.  Import service validates and stores tenant-scoped account records.
4.  A visitor session produces available company-level signals.
5.  Account matching service checks for a possible match.
6.  The match result includes confidence and evidence.
7.  Qualification proceeds normally.
8.  Routing evaluates lead score, intent, account tier, account owner,
    CRM ownership, and team rules where available.
9.  The appropriate SDR or account owner receives the handoff.

If account matching is unavailable or uncertain, standard routing
continues.

### 5.5 Human takeover journey

1.  Visitor requests a human, or a configured rule triggers escalation.
2.  System checks routing configuration and destination availability.
3.  System packages the transcript, summary, captured fields, score,
    consent context, and relevant knowledge references.
4.  System assigns or queues the conversation.
5.  Human representative receives the handoff through the configured
    integration or dashboard.
6.  Conversation enters human-owned state.
7.  Agent stops sending conflicting messages while human ownership is
    active.
8.  Human can return control to the agent when appropriate.

------------------------------------------------------------------------

## 6. Product Experience and Information Architecture

Initial application navigation:

1.  **Overview** --- conversion and agent performance summary.
2.  **Agent** --- identity, tone, goals, guardrails, page-aware opening behaviour, and demo invitation rules.
3.  **Knowledge** --- sources, ingestion, daily sync schedules, manual rehydration, versions, freshness status, and retrieval testing.
4.  **Conversations** --- transcript, summary, visitor context, and
    takeover.
5.  **Leads** --- captured prospects, qualification, score, and
    lifecycle.
6.  **Routing** --- rules, teams, fallback, and handoff.
7.  **Follow-ups** --- approved email templates and scheduled follow-up
    tasks.
8.  **Meetings** --- calendar connections and booking configuration.
9.  **Integrations** --- CRM, calendar, and other connectors.
10. **Account Intelligence** --- optional TAL management and account
    matching.
11. **Analytics** --- funnel and outcome reporting.
12. **Settings** --- workspace, users, roles, domains, security,
    billing, and retention.

Navigation should expose Account Intelligence only when enabled or
clearly label it as an optional capability.

### UX principles

-   Professional, modern B2B SaaS interface.
-   Clear typography and readable information density.
-   Avoid tiny fonts, low-contrast text, and faded colour combinations.
-   Strong visual hierarchy without excessive gradients or decorative
    effects.
-   Clear empty, loading, error, and success states.
-   Explain AI-derived scores and recommendations.
-   Make human takeover and agent pause controls obvious.
-   Keep the visitor widget fast, accessible, and unobtrusive.
-   Design desktop-first for administration while ensuring full mobile
    responsiveness.

------------------------------------------------------------------------

## 7. Technical Architecture

### 7.1 Architectural approach

Start with a modular monolith and clearly defined domain boundaries.
Extract independently scalable services only when usage, reliability, or
team ownership justifies it.

Avoid premature microservices and avoid a network of autonomous agents
for routine business operations.

Use a central conversation orchestrator that invokes specialized
capabilities and deterministic domain services.

### 7.2 Approved technology architecture

The approved direction is a **cloud-agnostic, TypeScript-first modular
monolith**, with managed authentication and a multi-provider AI layer.
The application must be deployable to another host or provider without
rewriting its domain logic. The initial deployment is a monthly VPS using
Docker Compose (see "Initial launch and deployment strategy" below);
provider-specific services must sit behind adapters and must not become
mandatory application dependencies.

| Layer | Approved baseline | Notes |
|---|---|---|
| Web application | Next.js, React, TypeScript | Tenant administration, dashboards, inbox, configuration |
| UI | Tailwind CSS and shadcn/ui | Shared design system and accessible components |
| Embeddable widget | React, TypeScript, Vite | Independent lightweight bundle; Shadow DOM or equivalent CSS isolation |
| Backend | Node.js, NestJS, TypeScript | Modular monolith and versioned APIs |
| API contract | OpenAPI | Public widget API and integration contracts |
| Primary database | PostgreSQL | Tenant, conversation, lead, booking, consent and configuration data |
| Vector retrieval | pgvector initially | Tenant-filtered vector and hybrid retrieval |
| ORM/migrations | Prisma, subject to validation | Schema migrations and typed access |
| Cache | Redis | Session/context cache, rate limiting and retrieval cache |
| Background jobs | BullMQ initially | Scheduled syncs, ingestion, email and CRM workflows |
| Durable messaging | Queue adapter; SQS, Pub/Sub or equivalent | Introduce where delivery guarantees and scale require it |
| Realtime | WebSockets / Socket.IO | Live visitor conversation and human handoff |
| Object storage | S3-compatible abstraction | Documents and ingestion artifacts; provider adapter |
| Authentication | Managed identity provider | OIDC/OAuth; SAML/enterprise SSO where required; provider selected in discovery |
| Authorization | Klempner-owned RBAC and tenant policy | Identity provider authenticates; Klempner authorizes tenant actions |
| LLM gateway | Internal provider-independent gateway | OpenAI, Anthropic, Google Gemini and additional providers |
| Embeddings/reranking | Provider adapters | Independently configurable from chat model provider |
| Observability | OpenTelemetry | Portable traces, metrics and logs |
| Error monitoring | Sentry or compatible provider | Adapter/configuration to avoid product dependency |
| Infrastructure | Docker/OCI containers and Docker Compose | Deployment definitions kept separate from application code |
| CI/CD | GitHub Actions | Build, test, scan and deploy to the VPS |
| Billing | Stripe adapter, subject to market availability | Billing provider is not embedded in domain logic |

#### Cloud portability rules

-   Package the API, workers, and supporting services as OCI-compatible
    containers.
-   Keep domain logic independent of AWS, Azure, or Google Cloud SDKs.
-   Define interfaces for object storage, queues, secrets, email, and
    deployment-specific services when portability has practical value.
-   Keep deployment manifests and provisioning scripts isolated under
    infrastructure directories.
-   Prefer PostgreSQL, Redis, OpenTelemetry, and standard protocols over
    proprietary equivalents when the trade-off is reasonable.
-   Do not attempt to support every provider on day one. Validate the
    initial VPS deployment first; prove portability only when a move is
    actually needed.
-   Document any deliberate cloud lock-in and its business justification.

#### Initial launch and deployment strategy

The first deployment is deliberately cost-sensitive. It must establish a
credible production architecture without introducing infrastructure that
only becomes useful at much higher scale.

- Keep the existing iwebandseo.com website hosting and delivery pipeline
  unchanged. Add the Klempner widget loader to the website template so the
  floating chatbot can appear across the site. Validate the current website
  stack and deployment process before changing any site files.
- Host the Klempner backend separately on one monthly-billed VPS initially.
  The planning baseline is approximately 4 vCPU and 8 GB RAM. A smaller
  2-vCPU/4-GB instance may be used for an internal proof of concept, but
  public launch should use capacity validated by load and ingestion tests.
- Use Docker Compose for the first deployment. Run the API, background
  worker, PostgreSQL with pgvector, and Redis as separate containers on the
  same host. Keep persistent data on explicit volumes and configure tested
  off-host backups.
- Keep API and worker processes logically separate even when they share a
  VPS. Keep the database and queue behind standard interfaces so they can
  move to managed services independently later.
- Use S3-compatible object storage for uploaded source documents and
  ingestion artifacts when needed. Avoid introducing a separate vector
  database for the initial release; PostgreSQL/pgvector is the baseline.
- Deploy immutable, versioned container images. Use environment-specific
  configuration, health checks, database migrations, rollback/forward
  recovery procedures, and a documented backup-restore test.
- Keep control-plane concerns (tenant provisioning, billing, deployment
  registry, release management) logically separate from data-plane concerns
  (widget sessions, conversations, retrieval, orchestration, integrations).
  They may run in the same application/deployment initially. Do not build a
  full customer infrastructure-provisioning control plane before demand
  requires it.
- Start with one shared multi-tenant deployment. Do not provision a server
  per customer before a paying customer, contractual requirement, or measured
  isolation/performance need justifies it. Preserve a path to dedicated
  single-tenant deployments through configuration, containerization,
  tenant-scoped data, and repeatable infrastructure definitions.
- Treat a single VPS as a launch architecture, not high availability.
  Document the single-host failure mode and recovery process. Introduce
  managed database, managed queue, replicas, autoscaling, or multiple zones
  only when reliability targets, customer commitments, or measured load
  justify their cost.

Initial monthly operating budget is a planning estimate, not a vendor quote:

| Cost area | Initial monthly estimate |
|---|---:|
| 4-vCPU/8-GB VPS | ₹3,500–₹4,500 |
| Backups and object storage | ₹300–₹700 |
| LLM API usage | ₹1,000–₹3,000 |
| Transactional email | ₹0–₹500 |
| Managed authentication | ₹0 initially, subject to provider terms |
| Monitoring and error tracking | ₹0–₹500 |
| Miscellaneous | ₹300–₹500 |
| **Planning total** | **approximately ₹6,000–₹10,000** |

The website's existing hosting is treated as an existing cost and is not
counted again. Recheck actual provider prices, taxes, usage, and billing
terms before purchase. Development labour, paid acquisition, and customer
specific services are outside this estimate.

#### Public demo and spend protection

The iwebandseo.com widget is publicly accessible and must be treated as an
untrusted entry point. Apply controls before enabling public traffic:

- Restrict widget sessions to configured, verified host origins. Treat
  tenant/widget identifiers as public identifiers, never as secrets.
- Apply per-IP, per-session, per-origin, and global rate limits, with abuse
  detection and bounded concurrency.
- Set initial guardrails of 15 turns per anonymous conversation and a
  maximum 500 generated response tokens per turn; make limits configurable
  after observing real usage.
- Start with a soft AI budget alert near ₹100/day and a hard monthly AI
  spend ceiling near ₹3,000. These are initial operating guardrails, not
  promises of exact spend. Alert before the ceiling and stop or degrade
  non-essential public-demo AI activity when the hard limit is reached.
- Provide a global AI kill switch and a graceful usage-limit response. Do
  not allow retries or queue replay to bypass spend limits.
- Use a restricted demo configuration and approved knowledge sources. Do
  not expose internal prompts, credentials, tenant data, admin APIs,
  unrestricted tools, arbitrary URL fetching, or unreviewed integrations.
- Keep public demo conversations isolated from administrative and other
  tenant data. Apply a disclosed retention policy and deletion workflow.
- Do not send unsolicited marketing email from anonymous demo conversations.
  A visitor's request for a meeting or response must not silently opt them
  into promotional nurture.
- Meter usage by tenant, session, model, and provider. Alert on abnormal
  token consumption, traffic spikes, provider retries, and queue backlogs.

#### Scale-out and migration path

Scale based on measured bottlenecks rather than projected enterprise scale:

1. Move PostgreSQL to a managed service when backup/restore, disk I/O,
   operational burden, or database availability becomes a constraint.
2. Move Redis/queues to managed infrastructure when queue reliability or
   host resource contention warrants it.
3. Add additional API and worker replicas behind a load balancer when
   concurrency and latency measurements require horizontal scaling.
4. Separate ingestion workers from conversation workers when crawling and
   embedding compete with live visitor response latency.
5. Offer dedicated single-tenant deployment only for validated commercial,
   compliance, data-residency, or performance requirements.
6. Keep deployment automation repeatable so a tenant can be moved without
   changing the product's domain model or widget integration contract.

#### Managed authentication rules

-   Use a managed identity provider for sign-in, MFA, password lifecycle,
    social login, and enterprise SSO capabilities. The exact provider is
    an open vendor-selection decision.
-   Integrate through standards-based OIDC/OAuth and SAML where required.
-   Klempner remains authoritative for tenant membership, role-based
    access control, resource permissions, and authorization decisions.
-   Do not treat a valid identity-provider session as authorization to
    access arbitrary tenant data.
-   Support provider migration through a normalized identity adapter and
    stable internal user identifiers.

#### Multi-provider AI rules

-   Build an internal LLM gateway with adapters for OpenAI, Anthropic,
    Google Gemini, and future providers.
-   Support per-task model selection, tenant-level allowed-provider
    policies, fallbacks, timeouts, rate limits, and cost/latency budgets.
-   Keep chat completion, embeddings, reranking, speech, and evaluation as
    distinct capabilities; providers need not be the same.
-   Normalize structured outputs and tool-call contracts at the gateway
    boundary.
-   Record provider, model, prompt version, token usage, latency, errors,
    and estimated cost without logging unnecessary personal data.
-   Do not silently switch providers where tenant data residency,
    contractual restrictions, or configured policies prohibit it.

The exact managed identity provider, VPS provider and region, email provider,
and model defaults remain vendor-selection decisions to validate before
production implementation.

### 7.3 Logical components

-   Web application and tenant administration.
-   Embeddable widget SDK.
-   Public widget/session API.
-   Authentication and authorization.
-   Tenant and workspace management.
-   Conversation orchestration.
-   LLM gateway and model policy.
-   Prompt and agent configuration.
-   Knowledge source registry and synchronization scheduler.
-   Knowledge ingestion, versioned indexing, retrieval, and cache.
-   Page-context resolver and contextual opener generator.
-   Lead and qualification service.
-   Scoring and lifecycle service.
-   Routing and handoff service.
-   Consent and communication policy service.
-   Follow-up scheduler.
-   Calendar availability and booking service.
-   Booking notification service for visitor and host confirmation/update emails.
-   CRM integration adapters.
-   Optional account intelligence service.
-   Analytics and event pipeline.
-   Usage metering and billing.
-   Audit and observability.

### 7.4 Conversation orchestration

The orchestrator owns the conversation lifecycle and decides which
capability to invoke.

It should:

-   Load tenant configuration.
-   Resolve permitted page context, such as URL, title, page category, and
    configured page objective.
-   Resolve session and conversation context, including structured state
    and rolling summaries.
-   Apply agent policy and tool permissions.
-   Retrieve relevant page-specific and intent-specific knowledge from the
    active tenant knowledge version.
-   Classify intent when needed.
-   Ask for missing qualification information only when relevant to the
    visitor’s expressed needs or an agreed next step.
-   Prefer answering and assisting before requesting contact information.
-   Offer a one-to-one demo when the visitor expresses interest or the
    conversation context makes the offer appropriate.
-   Invoke deterministic services for scoring, consent checks, routing,
    booking, and CRM operations.
-   Persist messages, events, decisions, and tool outcomes.
-   Escalate on uncertainty, policy violation, or human request.

LLM output must never be treated as proof that an external action
succeeded. The application must verify the result from the relevant
service or integration.

### 7.5 Deterministic versus AI responsibilities

  -----------------------------------------------------------------------
  Responsibility                      Owner
  ----------------------------------- -----------------------------------
  Understand natural-language visitor AI capability
  intent                              

  Draft a natural response            AI capability

  Retrieve relevant company knowledge Retrieval service

  Decide whether a field is present   Application logic
  in structured data                  

  Calculate configured lead score     Deterministic scoring service

  Determine MQL threshold             Tenant configuration + application
                                      logic

  Check consent and suppression       Deterministic policy service

  Check calendar availability         Calendar integration

  Confirm booking                     Calendar integration result

  Apply routing constraints           Deterministic routing service

  Persist CRM updates                 CRM adapter and application logic

  Enforce tenant permissions          Authorization layer

  Record audit events                 Application event/audit layer
  -----------------------------------------------------------------------

### 7.6 Event-driven workflows

Use domain events and background jobs for work that should not block a
visitor response.

Potential events:

-   `conversation.started`
-   `conversation.message.received`
-   `conversation.completed`
-   `lead.captured`
-   `lead.qualified`
-   `lead.score.updated`
-   `handoff.requested`
-   `handoff.assigned`
-   `meeting.booking.requested`
-   `meeting.booked`
-   `followup.scheduled`
-   `followup.sent`
-   `consent.granted`
-   `consent.withdrawn`
-   `crm.sync.requested`
-   `crm.sync.completed`
-   `knowledge.sync.requested`
-   `knowledge.sync.started`
-   `knowledge.sync.completed`
-   `knowledge.sync.failed`
-   `knowledge.version.published`
-   `knowledge.rehydration.requested`
-   `meeting.invitation.sent`
-   `meeting.booking.confirmed`
-   `account.matched` (only when Account Intelligence is enabled)

Events need stable identifiers, tenant context, timestamps, idempotency
keys where appropriate, and versioning strategy.

------------------------------------------------------------------------

## 8. Multi-Tenant Data and Domain Model

### 8.1 Tenant isolation

Every tenant-owned record must be scoped to a tenant. Authorization must
verify tenant membership on every relevant operation. Never rely only on
client-supplied tenant IDs.

Use PostgreSQL row-level security where appropriate as defence in depth,
alongside application authorization and tests.

### 8.2 Initial domain entities

  Entity                    Purpose
  ------------------------- -----------------------------------------------------
  Tenant                    Customer workspace
  User                      Authenticated user
  TenantMembership          User's tenant role and membership
  Agent                     Tenant's configured sales agent
  AgentVersion              Versioned agent configuration
  KnowledgeSource           Website/document/source metadata
  KnowledgeChunk            Tenant-scoped retrieval content
  KnowledgeIndexVersion     Immutable/published knowledge index version
  KnowledgeSyncRun          Scheduled or manual ingestion/rehydration run
  PageContextMapping        Tenant-defined page category and agent objective
  Visitor                   Pseudonymous visitor identity where permitted
  Conversation              Conversation lifecycle and metadata
  ConversationContext       Structured session state and rolling summary
  Message                   Individual conversation message
  ConversationEvent         Structured lifecycle events
  Lead                      Captured prospect
  LeadAttribute             Structured qualification fields and provenance
  QualificationProfile      Tenant-defined qualification schema
  LeadScore                 Score, dimensions, reasons, and version
  RoutingRule               Tenant-configured routing policy
  Handoff                   Assignment and human takeover record
  ConsentRecord             Purpose/channel-specific consent and changes
  CMPConfiguration          Tenant CMP adapter and category mapping
  ConsentPurposeMapping     Tenant-specific CMP-to-Klempner purpose mapping
  Communication             Follow-up message and delivery status
  FollowUpTask              Scheduled follow-up action
  CalendarConnection        Tenant calendar integration
  Meeting                   Booking and lifecycle state
  MeetingNotification       Visitor/host booking email delivery state
  CRMConnection             Tenant CRM connection
  CRMFieldMapping           Tenant field mapping
  IntegrationSync           Sync attempt and result
  AuditEvent                Security and business action audit
  UsageRecord               Billable usage and metering
  Account                   Optional tenant-specific company account
  TargetAccountList         Optional tenant-specific TAL
  TargetAccountMembership   Account membership, tier, and priority
  AccountMatch              Probabilistic visitor-to-account match and evidence

### 8.3 Optional module boundaries

Account Intelligence tables and services must be optional. Standard
routing must not require account records or an account match.

A company may exist in multiple tenants. Tenant-specific notes, scores,
account tiers, owners, membership, and engagement data must remain
isolated. A future normalized company identity service must not expose
one tenant's private intelligence to another.

### 8.4 Data provenance

For AI-derived or captured lead attributes, store where practical:

-   Value.
-   Source message or event.
-   Capture method: user stated, integration supplied, or AI inferred.
-   Confidence where applicable.
-   Timestamp.
-   Agent/configuration version.
-   Human correction or override history.

------------------------------------------------------------------------

## 9. Security, Privacy, and Trust

Security and privacy are product requirements, not post-MVP polish.

### 9.1 Baseline controls

-   Strong tenant isolation.
-   Role-based access control.
-   Secure authentication and session management.
-   Encryption in transit and at rest.
-   Secrets stored outside source control.
-   OAuth token encryption and scoped permissions.
-   Domain allowlisting for widget deployments.
-   Rate limiting and abuse protection.
-   Input validation and output encoding.
-   Secure file upload and content-type validation.
-   Malware scanning strategy for uploaded files.
-   Audit logging for administrative and sensitive actions.
-   Configurable retention and deletion workflows.
-   Backup and recovery procedures.
-   Dependency and vulnerability scanning.
-   Secure webhook verification.
-   Idempotency for external actions.
-   Least-privilege integration scopes.

### 9.2 AI-specific controls

-   Treat retrieved documents and website content as untrusted input.
-   Defend against prompt injection and tool-use manipulation.
-   Restrict tools by tenant configuration and agent permissions.
-   Require deterministic checks before external side effects.
-   Avoid exposing system prompts, secrets, or other tenant data.
-   Do not let one tenant retrieve another tenant's embeddings or
    content.
-   Log tool calls and outcomes without unnecessarily storing sensitive
    payloads.
-   Provide a safe fallback when retrieval is weak or contradictory.
-   Prevent unsupported claims and fabricated commitments.
-   Make AI identity transparent to visitors.

### 9.3 Consent and privacy

-   Separate service-response processing from marketing permission.
-   Enforce channel-specific consent and suppression.
-   Integrate with the customer CMP through configurable adapters, starting
    with OneTrust; support real-time consent state changes and unknown-state
    fail-safe behaviour.
-   Do not duplicate the customer CMP banner or hard-code CMP category IDs.
-   Separate cookie-category permissions from service-processing legal basis
    and marketing communication permissions.
-   Store consent wording/version and collection evidence.
-   Support withdrawal and opt-out.
-   Support tenant-configured retention.
-   Support deletion and export workflows as required.
-   Avoid collecting unnecessary personal data.
-   Review regional requirements for India, EU/UK, US, and other launch
    markets with qualified counsel.

This plan is not legal advice and does not assert compliance with any
jurisdiction.

------------------------------------------------------------------------

## 10. Reliability, Performance, and Cost Management

### 10.1 Reliability

-   External integrations must fail gracefully.
-   Failed background jobs must have bounded retries and dead-letter
    handling.
-   Booking and CRM mutations must be idempotent.
-   Widget failure must not break the host website.
-   Conversation state must survive recoverable service restarts.
-   Provide health checks and operational dashboards.
-   Define backup and recovery objectives before production launch.

### 10.2 Performance

Set measurable targets during implementation. Initial targets to
validate:

-   Widget bootstrap should be lightweight and asynchronous.
-   The host website must not wait for the AI backend to render.
-   Common API reads should be indexed and paginated.
-   Long-running ingestion and integration work must be asynchronous.
-   Stream conversational responses where supported.
-   Avoid sending full conversation history when a structured summary is
    sufficient.
-   Cache safe, tenant-scoped configuration and retrieval results where
    appropriate.

### 10.3 Cost controls

-   Track tokens and provider costs per tenant and conversation.
-   Support model routing by task and quality requirement.
-   Use smaller/cheaper models for classification and extraction when
    quality is sufficient.
-   Use stronger models for complex reasoning or response generation
    when justified.
-   Set tenant usage limits and alerts.
-   Track enrichment and external API costs separately.
-   Prevent runaway loops and excessive tool calls.
-   Expose usage transparently to administrators.

------------------------------------------------------------------------

## 11. Integrations Strategy

### MVP priority

1.  HubSpot CRM.
2.  Google Calendar.
3.  Email delivery provider.
4.  Website and document knowledge ingestion.
5.  Webhooks for customer-specific workflows.

### Later candidates

-   Salesforce.
-   Pipedrive.
-   Microsoft Outlook / Microsoft 365 Calendar.
-   Slack or Microsoft Teams notifications.
-   Notion and Google Drive knowledge sources.
-   Zapier and Make.
-   Additional enrichment providers.

### Integration design requirements

-   Adapter interface per integration category.
-   OAuth where available.
-   Tenant-scoped encrypted credentials.
-   Minimal required scopes.
-   Explicit field mapping.
-   Idempotency and deduplication.
-   Rate-limit awareness.
-   Retry and backoff.
-   Sync status visibility.
-   Disconnect and revoke support.
-   Webhook signature validation.
-   Integration contract tests using mocks and sandbox accounts.

Do not hard-code provider-specific behaviour into the conversation
orchestrator.

------------------------------------------------------------------------

## 12. Monetization Hypothesis

Pricing must be validated with customer interviews and real operating
costs.

Potential pricing dimensions:

-   Monthly platform subscription.
-   Conversation or AI usage allowance.
-   Number of agents and websites.
-   Knowledge base capacity.
-   Seats and workspaces.
-   Enrichment credits.
-   Advanced routing and analytics.
-   Enterprise security and administration.

Initial price hypotheses for discovery, not approved price commitments:

  Tier hypothesis     Indicative monthly price Intended customer
  ----------------- -------------------------- -----------------------------------
  Starter                               USD 49 Small B2B SaaS team
  Growth                               USD 149 Growing SaaS business
  Pro                                  USD 399 Established sales team
  Business                            USD 799+ Larger or multi-team organization
  Enterprise                            Custom Complex deployment and governance

Do not price purely by raw message count if that discourages useful
engagement. Test a hybrid model that aligns usage with value and keeps
costs predictable.

------------------------------------------------------------------------

## 13. MVP Definition and Release Roadmap

### Launch track: lean public validation on iwebandseo.com

This is the first deployment track and should be delivered in small,
verifiable vertical slices. Time ranges are planning estimates, not
commitments; security and quality gates take precedence over dates.

**Track A: Public widget and grounded answers (approximately 1–2 weeks)**

- Validate the existing iwebandseo.com hosting/template and add the
  asynchronous widget loader site-wide.
- Build the reusable floating launcher and responsive in-page chat panel.
- Deploy the API and worker using Docker Compose on a monthly VPS; run
  PostgreSQL/pgvector and Redis on the same host initially.
- Establish managed authentication for the administration app and
  server-side tenant authorization. Public widget sessions use a separate
  restricted flow.
- Ingest the approved iwebandseo.com website content and implement
  page-aware opening messages and grounded retrieval.
- Add rate limits, conversation limits, AI spend caps, usage metering,
  privacy notice, retention controls, health checks, and backups before
  enabling unrestricted public traffic.

**Track B: Qualification and demo booking (approximately 1–2 weeks)**

- Add progressive qualification, configurable scoring, and human handoff.
- Offer a one-to-one meeting only after understanding the visitor's need.
- Integrate Google Calendar availability and booking.
- Send confirmation emails to visitor and host only after confirmed booking.
- Add consent-aware communication and audit events.

**Track C: Repeatable customer onboarding (approximately 2–3 weeks)**

- Add tenant onboarding, website/source configuration, domain allowlists,
  widget configuration, and installation instructions.
- Add daily knowledge synchronization, manual rehydration, sync history,
  failure reporting, and safe index publication.
- Add tenant usage visibility, conversation analytics, and operational
  controls.
- Pilot with a small number of B2B SaaS design partners.

**Track D: Commercial and scale readiness (after validation)**

- Add billing and packaging after usage and willingness-to-pay are tested.
- Prioritize CRM integration depth based on pilot feedback; HubSpot remains
  the first CRM integration.
- Introduce managed data services, replicas, autoscaling, and dedicated
  tenant deployment only when revenue, load, or customer requirements
  justify the additional operating cost.

The initial validation target is 3–5 companies actively testing the product
and at least one credible willingness-to-pay signal before materially
expanding infrastructure spend.

### Release 0: Discovery and technical validation

Goals:

-   Interview target buyers and SDR/revenue operations users.
-   Validate the inbound sales use case and willingness to pay.
-   Test widget integration and performance.
-   Validate knowledge ingestion and retrieval quality.
-   Validate conversation orchestration and model costs.
-   Validate HubSpot and Google Calendar integration feasibility.
-   Confirm deployment, security, and tenancy design.

Deliverables:

-   Refined PRD and acceptance criteria.
-   Architecture decision records for major choices.
-   Clickable product prototype or UX flows.
-   Technical spikes and cost estimates.
-   Initial design system and repository structure.

### Release 1: MVP --- AI Sales Agent

Must include:

-   Multi-tenant SaaS foundation.
-   Tenant administration and authentication.
-   Website widget and configuration.
-   Agent identity, tone, goals, and guardrails.
-   Website/document knowledge ingestion with daily scheduled sync and
    administrator-triggered manual rehydration.
-   Versioned knowledge indexes with safe publication and freshness status.
-   Page-aware opening messages based on the active website page.
-   Grounded conversational responses and bounded conversation context.
-   Conversation history and summaries.
-   Progressive lead capture.
-   Configurable qualification fields.
-   Fit/intent/engagement scoring foundation.
-   Tenant-defined MQL threshold.
-   Basic routing and human handoff.
-   Calendar availability lookup and one-to-one demo booking.
-   Booking confirmation emails to both visitor and host after provider
    confirmation.
-   Email follow-up with consent/suppression enforcement.
-   Initial OneTrust CMP adapter and tenant-configurable consent mapping.
-   HubSpot integration.
-   Basic dashboard and funnel metrics.
-   Usage metering and cost visibility.
-   Audit events and essential security controls.
-   Optional TAL upload, account tiers, and account-aware routing if
    validated as part of the initial release. It must remain
    independently switchable and must not block standard routing.

### Release 2: Sales workflow expansion

-   Salesforce and Pipedrive integrations.
-   Microsoft calendar integration.
-   Advanced routing and territory rules.
-   Advanced qualification frameworks.
-   Better follow-up sequences and reminders.
-   Meeting rescheduling and no-show recovery.
-   Advanced human handoff workflows.
-   Returning visitor context where permitted.
-   TAL import improvements and CRM synchronization.
-   Enrichment provider adapters.
-   Advanced funnel analytics.
-   More administration and team controls.

### Release 3: Revenue Intelligence

-   Conversation quality evaluation.
-   Objection analysis.
-   Lead acceptance feedback loop.
-   Qualification recommendations.
-   Advanced account engagement.
-   Pipeline influence reporting when source data supports it.
-   Agent experimentation and controlled optimization.
-   Advanced enterprise governance and audit capabilities.
-   Expanded knowledge connectors and multilingual capabilities.

------------------------------------------------------------------------

## 14. MVP Acceptance Criteria

The MVP is not complete merely because a chatbot can respond.

### Tenant and security

-   A tenant can be created and configured.
-   Tenant users can only access authorized tenant resources.
-   Automated tests verify cross-tenant access is denied.
-   Tenant credentials and integration secrets are securely stored.
-   Administrative actions produce audit events.

### Agent and knowledge

-   A tenant can configure and preview its agent.
-   A tenant can ingest supported website/document sources.
-   Enabled sources synchronize daily, and an authorized admin can manually
    rehydrate an individual source or the full knowledge base.
-   Failed ingestion does not replace the last healthy published index.
-   The agent can answer supported questions using tenant knowledge.
-   The widget uses current page context to select a relevant opening message.
-   The agent answers visitor questions before requesting contact details;
    contact capture is not required to receive useful answers.
-   The agent clearly handles unknown or unsupported questions.
-   Knowledge from one tenant cannot be retrieved by another tenant.
-   The visitor can request a human.

### Qualification

-   The agent can progressively collect configured fields.
-   Captured values retain provenance where applicable.
-   Scoring is deterministic and explainable.
-   MQL thresholds are tenant-configurable.
-   Low-confidence or incomplete leads are not falsely represented as
    qualified.

### Routing and handoff

-   Standard routing works without TAM/TAL.
-   Configured rules route leads to the expected destination.
-   Fallback behaviour is defined and tested.
-   Handoff includes conversation summary and relevant qualification
    context.
-   Human takeover pauses conflicting agent activity.

### Consent and follow-up

-   Communication permission is represented by purpose and channel.
-   Follow-up is blocked when the required permission is absent or
    withdrawn.
-   Opt-outs are enforced.
-   Follow-up tasks have observable status and failure handling.
-   CMP consent updates are reflected in the policy engine without treating
    analytics consent as blanket marketing permission.

### Scheduling and CRM

-   Calendar availability is checked before offering slots.
-   Booking confirmation is based on the calendar provider's response.
-   Booking details are emailed to both visitor and configured host after
    successful provider confirmation.
-   Duplicate booking attempts are safely handled.
-   HubSpot sync supports configured mappings and safe retries.
-   CRM failure does not silently lose the internal lead record.

### Optional Account Intelligence

-   A tenant can enable or disable the module.
-   A tenant can upload and validate a TAL.
-   Account data is tenant-isolated.
-   Account matching exposes confidence and does not claim certainty.
-   TAL membership influences routing only according to tenant rules.
-   Non-TAL visitors can still qualify and route normally.
-   TAL membership alone does not create an MQL.

### Analytics and operations

-   Core funnel metrics are available.
-   Metrics identify their source and limitations.
-   Usage and estimated model costs are tracked by tenant.
-   Errors and integration failures are observable.
-   Build, tests, and deployment checks pass.

------------------------------------------------------------------------

## 15. Product Success Metrics

### North-star metric

**Sales-accepted opportunities generated or assisted by Klempner**,
measured only where the customer provides reliable downstream sales
outcome data.

### Supporting metrics

  Area            Metric
  --------------- -------------------------------------
  Engagement      Visitor-to-conversation rate
  Engagement      Meaningful conversation completion
  Lead capture    Visitor-to-lead conversion
  Qualification   Lead qualification completion
  Qualification   MQL generation rate
  Sales quality   MQL-to-SAL acceptance rate
  Conversion      Meetings booked per qualified lead
  Conversion      Meeting attendance rate
  Handoff         Time to human response
  Quality         Unsupported answer / fallback rate
  Reliability     Booking and CRM sync success
  Economics       AI cost per qualified lead
  Retention       Active tenants and retained revenue

Avoid optimizing for conversation count or MQL volume in isolation.
Higher volume is not success if sales acceptance and opportunity quality
deteriorate.

------------------------------------------------------------------------

## 16. Key Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Generic chatbot positioning         Position around inbound sales
                                      outcomes

  Poor answer quality                 Ground responses, test retrieval,
                                      show uncertainty

  Overly robotic conversation         Contextual discovery, conversation
                                      evaluation, user testing

  Hallucinated product claims         Approved knowledge, guardrails,
                                      safe fallback

  Low-quality MQLs                    Configurable scoring and downstream
                                      sales feedback

  CRM integration complexity          Adapter architecture, phased
                                      integrations

  Calendar booking errors             Provider confirmation, idempotency,
                                      reconciliation

  Consent mistakes                    Central policy engine and audit
                                      trail

  Tenant data leakage                 Tenant isolation, RLS defence in
                                      depth, automated tests

  LLM cost escalation                 Usage metering, model routing,
                                      limits

  Overly broad MVP                    Release gates and explicit deferred
                                      scope

  Unreliable account matching         Confidence, evidence, optionality,
                                      standard fallback

  Long enterprise sales cycles        Start with focused B2B SaaS ICP and
                                      measurable pilot
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 17. Open Decisions to Resolve During Discovery

These are not silently assumed to be finalized:

1.  Exact initial customer size and website traffic profile.
2.  Initial supported languages.
3.  Final LLM providers and model selection policy.
4.  Whether Outlook support is required for the first paid pilot.
5.  Email delivery provider and sender-domain setup.
6.  Human handoff channel: in-app inbox, CRM, email, Slack, or a
    combination.
7.  Exact qualification templates and default scoring weights.
8.  Billing provider and packaging.
9.  Initial hosting region and data residency requirements.
10. Whether optional TAL upload ships in the first public MVP or the
    first post-MVP release.
11. Exact data retention defaults and customer deletion workflow.
12. Production SLOs, support model, and incident response expectations.

Resolve decisions through customer evidence and documented
architecture/product decision records.

------------------------------------------------------------------------

## 18. Recommended Initial Execution Sequence

The launch track in §13 takes precedence: build the reusable widget first
and validate it on iwebandseo.com, running customer discovery in parallel
rather than as a gate.

1.  Validate tenant isolation and core data model.
2.  Build the reusable floating widget and public widget session API, with
    rate limits, conversation caps, spend controls and a kill switch.
3.  Build knowledge ingestion and retrieval for approved iwebandseo.com
    content.
4.  Build the conversation orchestrator, agent configuration and
    conversation streaming.
5.  Deploy to the initial VPS and install the widget site-wide on
    iwebandseo.com.
6.  Conduct focused customer discovery with B2B SaaS marketing, sales,
    and RevOps leaders, informed by real widget usage.
7.  Build progressive lead capture, qualification, and scoring.
8.  Build routing and human handoff.
9.  Add consent policy enforcement and email follow-up.
10. Add Google Calendar booking.
11. Add HubSpot integration.
12. Add basic analytics, usage metering, and operational visibility.
13. Add optional TAL management and account-aware routing behind a
    tenant-level feature flag.
14. Run security, privacy, performance, and end-to-end acceptance
    testing.
15. Pilot with a small number of design partners.
16. Measure sales outcomes and refine before broad launch.

------------------------------------------------------------------------

## 19. Baseline Decision Summary

The following decisions define the current product baseline:

-   Product name: **Klempner**.
-   Product category: **AI inbound sales development platform**.
-   Initial market: **B2B SaaS**.
-   Deployment: **Multi-tenant SaaS**.
-   Product strategy: **Standalone, CRM-agnostic platform**.
-   Initial CRM priority: **HubSpot**.
-   Initial autonomy: **Human-supervised, policy-controlled agent**.
-   Primary journey: **Page context → contextual opening → knowledge-grounded
    answers → understand needs → offer 1:1 demo → live availability → booking
    → confirmation emails to visitor and host → CRM/human handoff**.
-   Primary outcome: **More qualified sales opportunities and measurable
    pipeline contribution**.
-   TAM/TAL: **Optional tenant-level Account Intelligence capability**.
-   Outbound cold prospecting: **Out of MVP scope**.
-   Architecture direction: **Modular monolith, central orchestrator,
    deterministic business services, provider adapters**.
-   Technology baseline: **Next.js, React, TypeScript, NestJS, PostgreSQL,
    pgvector, Redis, BullMQ, Docker/OCI, Docker Compose, OpenTelemetry**.
-   Hosting strategy: **Provider agnostic**, starting with one monthly VPS
    and Docker Compose; provider-specific services behind adapters.
-   Authentication: **Managed identity provider**, with Klempner-owned
    tenant RBAC and authorization.
-   LLM strategy: **Multi-provider**, through an internal gateway supporting
    OpenAI, Anthropic, Google Gemini, and future providers.
-   Default visitor journey: **Page context → contextual opening → answer
    questions from synced knowledge → understand needs → offer 1:1 demo →
    check live availability → book → email visitor and host → CRM/human
    handoff**.
-   Knowledge operations: **Daily scheduled sync plus administrator-triggered
    manual rehydration**, versioned and safely published.
-   Conversation strategy: **Consultative-first; answer questions before
    requesting contact details; offer a 1:1 demo after addressing needs**.
-   First live deployment: **iwebandseo.com**, with a site-wide floating
    chatbot launcher and in-page chat panel; no separate demo page.
-   Widget strategy: **One reusable, versioned embeddable widget** for the
    first site and future customer websites.
-   Initial hosting: **Existing website hosting remains unchanged; Klempner
    backend runs separately on a monthly VPS using Docker Compose**.
-   Initial deployment shape: **One shared multi-tenant deployment**, with
    API, worker, PostgreSQL/pgvector, and Redis separated as containers.
-   Initial budget: **approximately ₹6,000–₹10,000/month**, subject to
    actual provider prices and measured usage.
-   Launch posture: **Cost-sensitive validation first; no per-customer
    servers, Kubernetes, or managed data services until justified**.
-   Initial public-demo guardrails: **15 turns per anonymous conversation,
    500 response tokens per turn, approximately ₹100/day soft alert and
    ₹3,000/month hard AI spend ceiling**, configurable after observation.
-   Scale strategy: **Separate control-plane and data-plane concerns
    logically; scale database, workers, replicas, and tenant isolation
    independently when customer demand requires it**.

This document is the approved planning baseline once accepted.
Implementation status belongs in `currentstate.md`; historical changes
belong in `changelog.md`. Do not silently rewrite the baseline to make
unfinished work appear complete.
