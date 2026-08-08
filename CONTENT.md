# vishaljangid.in — Content Package v3

Copy-ready portfolio content, built from real project detail. Replace anything in
`[brackets]` before publishing.

**Positioning:** Principal engineer with 9+ years of production systems experience,
available for fractional CTO, technical advisory, and scoped delivery work. Sells technical
judgment first, implementation second.

---

## 1. HOME

### Hero
**Eyebrow:** Available for fractional CTO & consulting engagements

**Headline:** Systems that had to be correct, not just finished.

**Subheadline:** Principal full-stack engineer. Pharmaceutical research platforms under
regulatory audit requirements, Red Bull's North American distributor systems, AI assistants
in production. I take on fractional CTO engagements, technical advisory, and delivery work
for teams that need senior judgment they can't hire full-time.

**CTA buttons:** [Book an intro call] [See the work]

### Trust strip
- **9+ years** — production systems, continuously
- **Enterprise clients** — US pharmaceutical research, Red Bull North America
- **Architecture → production** — I design it, build it, and support it live
- **Available part-time** for advisory and fractional engagements

### What I actually get hired for (4 cards)

**1. Complex domain systems**
Permissions models, audit trails, configurable data schemas, compliance-driven workflows.
The systems where "just add a field" turns into a six-month project if the foundation is
wrong. I've spent years on one of these and know where the bodies are buried.

**2. Fractional CTO & technical advisory**
For founders and small teams with a product but no senior technical voice. Architecture
decisions, build-vs-buy calls, code review standards, delivery cadence, and an honest
answer on whether the thing you're about to build is the right thing.

**3. AI integration that ships**
Production LLM features — OpenAI API, FastAPI backends, streaming responses, prompt and
conversation-state architecture kept properly decoupled from the UI. Not demos. Things
users touch.

**4. Integration & platform engineering**
SSO across multiple applications, message queues, third-party APIs, Salesforce OAuth
flows, AWS deployment that survives production. The connective work most teams stall on.

### Selected work
- **LakePharma DPM** — data & process management platform for a US pharmaceutical research
  company · *long-running engagement, team of 10*
- **Red Bull WingTips** — offline-first distributor incentive platform, Red Bull North
  America
- **Red Bull DP Evolution** — distributor scoring, analytics, and benchmarking system
- **AI Conversational Assistant** — React + FastAPI + OpenAI, with response streaming

### Closing band
**The expensive technical problems are old decisions, not new bugs.**
I've maintained systems long enough to know which choices come back. That's what you're
hiring.
[Start a conversation]

---

## 2. ABOUT

### Headline
I've maintained the same platform since 2017. That teaches you things shipping doesn't.

### Body

I'm Vishal Jangid — a full-stack engineer based in Jaipur, India, nine years into building
software that other people depend on.

Since 2017 I've been a core developer on LakePharma's Data & Process Management platform, a
system used by a US pharmaceutical research company working in antibody and protein
engineering. It's the kind of software where a permissions bug isn't an inconvenience and
"who changed this record and when" is a question with regulatory weight. I built the
four-layer permissions model, the audit trail that tracks every change in the system, the
27 configurable custom field types, the SSO layer across client applications, and the
RabbitMQ-backed notification system. I also own code review standards and production
support — which is to say I've spent years living with my own architectural decisions, good
and bad.

I've also built two platforms for Red Bull North America: WingTips, a distributor incentive
programme that had to work offline in the field and reconcile with the cloud on reconnect,
and DP Evolution, an automated distributor scoring and benchmarking system. On those I
presented technical plans directly to senior stakeholders — the part of engineering where
you find out whether you actually understand your own design.

More recently I've moved into Python and AI work: a conversational assistant built
end-to-end on React and FastAPI against the OpenAI API, with response streaming and
conversation state kept cleanly separated from the interface.

I'm now taking on independent work — fractional CTO engagements, technical advisory, and
scoped delivery — alongside my primary role.

### What nine years taught me
- **Maintenance is the real test.** Anyone can ship a feature. Fewer can ship one that's
  still cheap to change in year six.
- **Permissions and audit are architecture, not features.** Retrofitting them costs ten
  times what building them in does.
- **Offline-first is a design constraint, not a fallback.** WingTips taught me that the
  sync logic is the product.
- **Own production support.** An engineer who never gets the call doesn't fully understand
  what they built.
- **Boring technology is a feature.** Novelty is a cost paid by whoever maintains it next.

### Technical depth

**Frontend** — React.js, Redux, Context API, Next.js, TypeScript, JavaScript (ES6+),
HTML5, CSS3, SASS

**Backend** — Node.js, Express.js, Laravel, Python, FastAPI, REST API design, OAuth 2.0,
PHP (Zend 2, CakePHP)

**AI** — OpenAI API integration, conversational assistants, response streaming, prompt
design, conversation context and session management, AI agent workflows

**Data** — MongoDB, MySQL, schema design for configurable/dynamic data models, batch record
processing

**Architecture** — multi-layer permissions systems, audit logging, SSO across applications,
message queues (RabbitMQ), offline-first sync, code review standards

**Cloud & Delivery** — AWS (EC2, S3, RDS, IAM, Elastic IP), Docker, Nginx, Jenkins CI/CD,
PM2, Certbot/SSL, production debugging

**Tooling** — Git / GitHub / Bitbucket, Webpack, Jest

---

## 3. CASE STUDIES

### LakePharma — Data & Process Management Platform
**Client:** LakePharma, US pharmaceutical research (antibody & protein engineering)
**Role:** Core full-stack developer, team of 10 · 2017–present
**Stack:** Next.js, Node.js, Laravel, PHP (Zend 2), MongoDB, MySQL, RabbitMQ

**Context.** Pharmaceutical research generates data that has to be structured, permissioned,
and traceable. Different research programmes need different data shapes; different staff
need different visibility; and every change needs to be answerable later. A rigid schema
fails the first requirement, and a loose one fails the other two.

**What I built.**
- **27 configurable custom field types**, each with its own behaviour and validation rules —
  letting research teams model new data structures without engineering involvement.
- **A four-layer dynamic permissions system** operating at profile, user, criteria, and
  field level. Field-level permissions on configurable fields is the hard case: the
  permission model has to stay coherent while the schema underneath it changes.
- **A system-wide audit trail and activity logger** tracking every change across the
  platform — the record that makes the system defensible under review.
- **SSO across multiple client applications**, so a single identity works consistently
  across the product suite.
- **A RabbitMQ-backed notification system** for tasks and to-dos, decoupling notification
  delivery from the request cycle.
- **Batch record processing** in Node.js and MongoDB for high-volume data operations.

**Beyond the code.** I own code review standards for the team and ongoing production
support. Years on a single platform means the architectural decisions I made early are still
mine to answer for now — which is the most useful feedback loop an engineer can have.

> **Publishing note:** LakePharma is named in your existing proposal PDF, and antibody/
> protein engineering is public company information. Still worth confirming with A3logics
> that named client disclosure on a personal site is acceptable before this goes live.
> If not: anonymize to "a US-based pharmaceutical research company." The detail below is
> what sells — the name is a bonus.

---

### Red Bull — WingTips
**Client:** Red Bull North America
**Role:** Developer & tester, team of 3
**Stack:** CakePHP, jQuery, AJAX, amChart, PHPExcel

**Context.** A distributor incentive platform for Red Bull's North American partner
network. Partners enrol in incentive programmes, upload photo and video evidence from the
field, and submit tests and forms.

**The hard constraint.** Distributors use this in the field, where connectivity is not a
given. The platform had to work fully offline and reconcile with cloud data once
reconnected — which makes sync conflict handling, not the UI, the actual product. Getting
this wrong doesn't produce an error message; it produces quietly incorrect incentive data
that someone gets paid on.

**What I owned.** Requirements through delivery: build, third-party integrations (amChart
for reporting visualisation, PHPExcel for data export), coding standards, and production
bug support after launch.

---

### Red Bull — DP Evolution
**Client:** Red Bull North America
**Role:** Developer & tester, team of 3
**Stack:** CakePHP, jQuery, AJAX, amChart, PHPExcel

**Context.** Red Bull's Distribution Evolution programme needed to assess distributor
performance consistently across a large partner network — and turn that assessment into
action rather than a report nobody reads.

**What I built.** A distributor survey system with automated scoring, analytics, reporting,
and cross-distributor benchmarking; a DPM interface for tracking the resulting action plans;
and a scorecard reporting on the programme's own effectiveness. The last part matters — the
system measures whether the programme is working, not just whether distributors are.

**Beyond the code.** I presented technical plans directly to senior Red Bull stakeholders,
and owned the amChart and PHPExcel integrations plus post-launch support.

---

### AI Conversational Assistant
**Role:** Designed and built end-to-end
**Stack:** React, Python (FastAPI), OpenAI API

**Context.** Building a conversational AI assistant properly — not a demo wired straight
from a chat box to a completions endpoint.

**What I built.** A React chat interface against a FastAPI backend handling OpenAI API
calls, prompt construction, and conversation context and session management. Implemented
response streaming for low-latency replies, and — the decision that matters — kept prompt
logic and conversation state fully decoupled from the UI.

**Why that matters.** Prompts change constantly; interfaces shouldn't. Keeping the two
separate is what makes an AI feature maintainable, and it's the same pattern required to
wire custom agents into an existing product rather than bolting a chatbot onto the side.

---

### Independent & consulting work

**Acomm** — Real-time platform (Vite + React, Express 5, Socket.io) deployed end to end on
AWS: Elastic IP, Nginx reverse proxy, PM2 process management, Certbot SSL. Two
production-only failures worth naming: a Salesforce JWT private key silently truncated by
the environment variable layer, throwing an authentication error that pointed at entirely
the wrong thing; and a DNSSEC validation conflict blocking SSL issuance that presented as a
Certbot bug. Both found by working down the stack rather than guessing upward from the
error message.

**UIT Hub** — Salesforce-integrated portal (React, Node.js, OAuth JWT Bearer flow). Routed
all Salesforce OAuth exchange server-side through the Node backend rather than from the
browser. This clears the CORS restriction, but the real reason is that it keeps tokens and
connected-app credentials off the client entirely. The obvious fix here is a proxy hack; the
correct one is an architectural boundary.

**AI CRM Insights Assistant** *(prototype)* — Exploratory architecture pairing FastAPI, an
LLM analysis layer, and Supabase over Salesforce CRM data. The interesting problem isn't
summarisation — it's grounding output in retrieved records so a human can verify it, rather
than producing plausible fiction about their own pipeline.

---

## 4. SERVICES & ENGAGEMENT

### Headline
Senior engineering judgment, part-time.

### Intro
Most companies that need a CTO don't need one forty hours a week. They need someone
accountable for technical direction, available when the decisions get made, and able to
build the difficult parts personally. I take on a small number of engagements alongside my
primary role — which means I'm selective, and I'll tell you early if I'm not the right fit.

### Engagement models

**Fractional CTO / Technical Advisory** — *rolling monthly*
Ongoing technical ownership: architecture, roadmap feasibility, build-vs-buy decisions,
code review standards, and engineering hiring input. I sit in the meetings where technical
decisions get made and I'm accountable for them.
*Typically 1–2 days per week, three-month minimum.*

**Architecture Review & Technical Due Diligence** — *fixed scope, fixed fee*
A structured assessment of a codebase, data model, infrastructure, and delivery process,
delivered as a written report: what's solid, what's load-bearing and fragile, what the next
twelve months realistically costs, and what I'd fix first. Useful before an investment, an
acquisition, or a rebuild decision.
*Typically 1–2 weeks.*

**Scoped Delivery** — *defined build*
Hands-on delivery of a specific system: an integration, a permissions or audit layer, an AI
feature, a platform migration. Architecture through production deployment and handover
documentation.

### Where I'm strongest
- Permissions, audit, and compliance-shaped systems — where correctness is the requirement
- Configurable data models that don't calcify as requirements change
- Production AI features built to be maintained, not demoed
- Integration work: SSO, message queues, OAuth, third-party APIs, legacy-to-modern bridges
- Offline-first and sync-critical applications
- Small teams that need a level-up more than another pair of hands

### How it starts
A 30-minute call. You describe the situation; I tell you honestly whether I'm the right
person for it. If I'm not, I'll usually know who is.

[Book a call]

---

## 5. CONTACT

### Headline
Tell me what's breaking.

### Body
Whether it's a system that needs building, an integration nobody on the team wants to
touch, or a technical decision you'd like a senior second opinion on before you commit —
I'd like to hear about it.

I take on a limited number of engagements at a time, so I can usually tell you within a day
or two whether it's a fit.

**Email:** [your email]
**LinkedIn:** [url]
**GitHub:** [url]
**Based in:** Jaipur, India — working across IST with regular US-hours overlap

**Current availability:** [e.g. "Taking new part-time engagements from September 2026."
Keep this current — it's the first thing a serious client checks.]

**Form fields:** Name / Company / Email / What are you working on? / Rough budget range
(optional) / Submit

---

## SEO metadata

**Home**
Title: `Vishal Jangid — Principal Engineer & Fractional CTO`
Description: `Nine years building production systems — pharmaceutical research platforms,
Red Bull distributor systems, production AI features. Available for fractional CTO,
technical advisory, and scoped delivery.`

**About**
Title: `About — Vishal Jangid, Principal Full-Stack Engineer`
Description: `Years on a single pharmaceutical research platform, plus enterprise work for
Red Bull North America. Permissions architecture, audit systems, AI integration, and what
long-term maintenance actually teaches you.`

**Work**
Title: `Case Studies — Vishal Jangid`
Description: `LakePharma's data & process management platform, Red Bull WingTips and DP
Evolution, and production AI assistants built on React, FastAPI, and the OpenAI API.`

**Services**
Title: `Fractional CTO & Technical Advisory — Vishal Jangid`
Description: `Fractional CTO engagements, architecture review, technical due diligence, and
scoped delivery for founders and small engineering teams.`

**Contact**
Title: `Contact — Vishal Jangid`
Description: `Available for part-time fractional CTO, advisory, and delivery engagements.
Based in Jaipur, working with clients globally.`

---

## Before you publish

**1. Decide the title you're comfortable defending.** I've used "principal engineer
available for fractional CTO work" rather than "CTO," because your titles are Software
Engineer and Developer & Tester, and a client who checks LinkedIn will see that. What
genuinely supports senior positioning is in the work itself: you own code review standards,
you designed a four-layer permissions model and a system-wide audit trail, and you presented
technical plans to senior Red Bull stakeholders. That's a strong, honest case. If you want
to lead with "Fractional CTO" anyway, it's a defensible service description rather than a
title claim — just be ready for the question.

**2. Check your A3logics employment terms** before advertising availability publicly.
Moonlighting clauses are common in Indian IT contracts and this site is a public statement
of intent. Worth ten minutes now rather than a conversation later.

**3. Confirm the LakePharma name is yours to use.** It's in your proposal PDF already, but a
public website is a different exposure. If in doubt, anonymize — the architecture detail is
what sells, not the logo.

**4. Add numbers where you can.** Users on the LakePharma platform, distributors on the Red
Bull systems, records processed in a batch run. Rough and honest beats absent. The "27
custom field types" and "four-layer permissions" specifics already do this well — that's
why those sections are the strongest on the page.

**5. Keep "MERN" out of public copy.** It reads as bootcamp vocabulary and undersells a
nine-year record. Name the technologies instead.
