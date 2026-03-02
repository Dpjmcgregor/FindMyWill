# Find My Will MVP Product Spec

## 1) Landing page copy (draft)
### Hero
**Headline:** Find My Will  
**Sub-headline:** Families often do not know where a will is stored. We run a structured search and report back clearly so you can make informed next moves.

### Exact 7-day promise wording
> **Our 7-day promise:** We complete our defined checks and send your written Search Report within 7 days. If we cannot locate a will from those checks, we will report it as **not located**, explain what we checked, and outline likely next steps. Some third parties may reply after 7 days.

### What this means / does not mean
- Means: defined checks completed + written report by day 7.
- Does not mean: guaranteed will location, guaranteed third-party responses, or legal advice.

### Trust and conversion blocks
- Privacy-first handling, encryption in transit, restricted staff access.
- Clear authority and consent declarations.
- Plain-English Search Report PDF with documented actions.
- CTA: **Start a Will Search**; Secondary CTA: **Talk to us**.

## 2) User journey
1. Visitor lands on page and understands service scope/disclaimers.
2. Starts wizard and submits minimal viable details.
3. System creates case + 7-day deadline and internal checklist.
4. Admin runs playbook outreach and updates notes/tasks.
5. Admin generates Search Report PDF (located / not located).
6. Client receives report via email flow (stubbed in MVP).

## 3) Screens
- Landing page
- Intake wizard (4 steps)
- Admin login + dashboard cards
- Report generation action confirmation

## 4) Data model
- `cases`: identity details, relationship, location clues, consent, delivery email, payment placeholder, status, timestamps, deadline.
- `timelines`: per-case events.
- `analytics`: event name + payload JSON.

## 5) Edge cases
- Incomplete user data: accept optional fields and continue with fallback checks.
- Third-party delay: report by day 7 still issued, noting dependencies pending.
- No result: use “not located” wording, not “lost”.
- Ambiguous authority: flag case for manual evidence request.

## 6) Compliance/copy blocks
- Not legal advice disclaimer in landing, wizard, report.
- GDPR note: process data for will-search operations only.
- Retention placeholder: uploads deleted after **[X] days** once firm confirms policy.
- Security note: encryption in transit + restricted access controls.

## 7) Search playbook
Standard checks:
1. Known solicitor/will writer/conveyancer outreach.
2. Bank safe custody/deposit clues.
3. Prior correspondence and file review clues.
4. Home/document storage indicators.
5. Online provider indicators.

Decision logic:
- Missing known organisations -> add regional shortlist outreach.
- “Online” mention -> prioritise digital provider checks.

## 8) Analytics events
`page_view`, `intake_started`, `intake_completed`, `payment_started`, `case_created`, `report_generated`, `lead_contact_clicked`.
