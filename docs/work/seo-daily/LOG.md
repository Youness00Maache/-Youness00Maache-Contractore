# SEO daily log (newest first). Procedure: `DAILY_PROCEDURE.md`. Data snapshots: `metrics/`.

## State (update at the end of every run)
- Timer: `contractordocs-daily-seo`, every day 19:00 local (PC time zone UTC+0). Set up 2026-11-15.
- First publication: 2026-11-17 (the setup session's article, published by hand at the owner's request; the 2026-11-16
  timer run had skipped: weekly usage at 90%).
- METHOD CHANGED 2026-11-24 (owner): data-first topics (Search Console + Keyword Planner volumes), SERP check, one post
  at a time, 1-2 page improvements every day. See "The method" at the top of DAILY_PROCEDURE.md.
- Posts live from this routine: 51 (+4 on 2026-12-23; was 47: 20 up to 2026-11-24 + 4 on 2026-11-26 + 4 on 2026-11-29 + 3 on 2026-12-03 + 4 on 2026-12-15 + 4 on 2026-12-16 + 4 on 2026-12-20 + 4 on 2026-12-22). Posts before it: 24. Registry order = newest first.
- Last data review: 2026-12-20 (`metrics/2026-12-20.md`, Google only: Bing signed out). Next review due 2026-12-23.
- NO RUNS 2026-12-04 to 2026-12-14, 2026-12-17 to 2026-12-19 and 2026-12-21 (the timer did not produce a run).
- Pending Google indexing requests (pending-index): rfi-request-for-information-construction, how-to-number-invoices, how-to-estimate-a-flooring-job (quota hit 2026-12-23). Also owed: H1 improvements + the data review due 12-23.
- (old) 2026-12-22 note: none. 2026-12-22: 6 requests accepted (4 posts + 2 improvements), no quota message. 2026-12-20: 7 requests accepted, no quota message (12-15
  and 12-16 stopped at 6); plan for 6 to 7.
- Keyword Planner works (2026-12-15): Tools > Keyword Planner > "Get search volume and forecasts" with a keyword list,
  then set the location to United States (it starts on Morocco). It creates a draft plan; that is fine (no campaign, no
  payment). Volumes read today are in `metrics/2026-12-15.md` and the backlog.
- Bing Webmaster Tools: signed out on 2026-12-20; on 2026-12-22 signed in to an account with NO site ("Welcome, add your
  site"). The owner needs to sign in with the account that holds contractordocs.app, or approve the import from Search
  Console. Do not click Import without the owner's OK. IndexNow keeps covering Bing meanwhile.
- Unpublished work waiting on branch `seo-daily`: none (everything is on origin/main).
- Google quota tip: run the Google requests BEFORE ~20:00 local, or at least before the Framitor job reaches its
  indexing step, because both share the account's daily quota.
- Chrome note 2026-11-26: the owner's device (deviceId 23a0a75c) showed as "Browser 3"; select it by deviceId. In a
  narrow window the URL inspection box is hidden behind the search icon.
- Usage: NO stop line any more (owner's order 2026-11-17: run every day whatever the percentages). See step A of the procedure.

## Access check, 2026-11-15 ~21:30 UTC (setup session, look only, nothing changed)
Chrome: one browser connected, shown as "Browser 1" (deviceId 23a0a75c-cc82-4d0f-b3b0-312e9279d13e; NEXT_STEPS calls the
same device "Browser 2"; select it by deviceId). Both dashboards were already signed in and loaded in 5 to 10 seconds.
- Google Search Console, property `https://www.contractordocs.app/` (URL-prefix): opens. Sitemaps: `/sitemap.xml`
  submitted Nov 14 2026, last read Nov 14 2026, status Success, 37 discovered pages (it was read BEFORE the 14 landing
  pages and the 9 newest posts existed on the site: it will pick up the 51+ URLs on its next read; a "Submit" of the same
  sitemap URL is allowed if it has not re-read it in a few days). Performance: 0 clicks and 0 impressions, data only up to
  11/13/26 (data is about 2 days behind). Page indexing report: "Processing data, please check again in a day or so" (the
  property is new). URL Inspection of https://www.contractordocs.app/blog/contractor-paperwork-checklist: "URL is on
  Google", page is indexed, HTTP 200, "Request indexing" button present (not clicked).
- Bing Webmaster Tools, site `https://www.contractordocs.app/` (imported from Google): opens. Sitemap `/sitemap.xml`
  imported 11/14/2026, last crawl 11/14/2026, status Success, 37 URLs discovered, 0 errors. Home says data and reports
  take up to 48 hours to appear. URL Submission: quota 100 URLs per day, 0 submitted in the last 28 days (not used yet).
- Blockers: none. Expect empty data in the first review (day 3); judge by indexation first, impressions second.

## Topic backlog (take the best unused rows; add rows from data reviews at the TOP)
Rating: H = specific question with clear buyer/contractor intent, M = good, L = fill-in. Status: `todo`, `used <date>`.
Verify every fact (laws, numbers, product features) before writing. Legal and tax topics: rules vary by state.

| Rating | Working title / target query | Intent | Notes | Status |
| --- | --- | --- | --- | --- |
| H | notice of intent to lien / preliminary notice | question / template | KP 12-22: 100-1K each (mechanics lien 10K-100K); state rules vary a lot, not legal advice | todo |
| H | demand letter for payment (contractor) | template | KP 12-22: 1K-10K | used 2026-12-23 |
| H | conditional vs unconditional lien waiver | question | KP 12-22: 1K-10K each (unconditional +900%); GSC 6 impr each @38-42; lien-waivers-explained covers it: refresh first | todo |
| M | request for information (RFI) construction | template | KP 12-22: 1K-10K | used 2026-12-23 |
| M | proforma invoice / deposit invoice for contractors | question | KP 12-22: proforma 10K-100K (mostly import/export intent), deposit invoice 100-1K | todo |
| M | flooring estimate; siding estimate | how-to / trade | KP 12-22: 100-1K each (flooring +900%) | flooring used 2026-12-23; siding todo |
| M | handyman / landscaping / roofing contract template | template / trade | KP 12-22: 100-1K each; not legal advice | todo |
| M | painting / handyman / HVAC / remodeling estimate template | template / trade | KP 12-22: 100-1K each | todo |
| M | how to number invoices | question | KP 12-22: 100-1K | used 2026-12-23 |
| M | 1099 for subcontractors | question | KP 12-22: 100-1K; tax: verify with IRS pages | todo |
| H | purchase order vs invoice | comparison | KP 12-22: 100-1K (+900%) | used 2026-12-22 |
| H | AIA billing / construction pay application | how-to | KP 12-22: AIA billing 1K-10K | used 2026-12-22 |
| H | REFRESH how-to-write-a-construction-invoice for "contractor invoice template" | refresh | KP 12-20: contractor invoice template 1K-10K; page 83 impr @17.8 (12-22) | done 2026-12-22; judge 12-28 |
| H | REFRESH construction-proposal-template for "sample contractor proposal" | refresh | GSC 12-22: page 855 impr @61.1, 0 clicks | done 2026-12-22; judge 12-28 |
| H | construction bid sheet | template | KP 12-20: 100-1K (+900%); check overlap with contractor-bid-template (445 @54): maybe refresh instead | todo |
| M | drywall estimate (how to estimate a drywall job) | how-to / trade | KP 12-20 and 12-22: 100-1K | used 2026-12-22 |
| M | roofing estimate template | template / trade | KP 12-22: 100-1K; model: plumbing-estimate-template | todo |
| H | plumbing estimate template | template / trade | KP 12-22: 100-1K (+900%) | used 2026-12-22 |
| M | painting contract template | template / trade | KP 12-20: 100-1K; link construction-contract-template; not legal advice | todo |
| H | concrete estimate | how-to / trade | KP 12-20: 1K-10K | used 2026-12-20 |
| H | construction contract template (+ home improvement / remodeling contract) | template | KP 12-20: 1K-10K; home improvement contract and remodeling contract template 100-1K each (covered in the same post) | used 2026-12-20 |
| M | electrical estimate template | template / trade | KP 12-20: 100-1K | used 2026-12-20 |
| H | invoice payment terms (what to put on a contractor invoice: due on receipt, net 15/30, deposit, progress) | question / template | KP 12-16 and 12-20: invoice payment terms 100-1K, invoice terms and conditions 100-1K; absorbed the "net 30 vs due on receipt" row | used 2026-12-20 |
| M | REFRESH daily-job-report-template for "construction daily log" | refresh | KP 12-16: construction daily log 100-1K (+900% 3-month change); the daily report post covers the intent: add the wording, not a new post | todo |
| H | material takeoff | how-to | KP 12-16: 100-1K | used 2026-12-16 |
| H | REFRESH e-signatures-for-contractors for "electronic contract signing" / "esign contract" | refresh | GSC 12-16: electronic contract signing 23 @42.4, esign contract 23 @56.3, esign contracts 20 @49.3, construction contract e signature 22 @79.6; page 364 impr @43 (12-15) | done 2026-12-16; judge 12-24 |
| H | construction schedule template | template | KP 12-15: 100-1K (High competition); app has only a basic job calendar: be honest | used 2026-12-16 |
| M | plumbing scope of work template | template / trade | GSC 12-16: 34 impr @23.5 on the general scope post; KP 10-100; maybe electrical/HVAC scope variants later (KP 12-16: electrical scope of work 10-100) | used 2026-12-16 |
| M | REFRESH past-due-invoice-letter for "past due invoice letter" / "past due notice" | refresh | GSC 12-15: 352 impr @18.8, 0 clicks | done 2026-12-15; judge 12-21 |
| H | contractor receipt template | template | KP 12-15: 100-1K; GSC handyman receipt template 36 impr | used 2026-12-15 |
| H | REFRESH how-to-write-a-construction-invoice (or new post) for "contractor invoice template" / "construction invoice template" | refresh / template | KP 2026-11-29: 1K-10K each; post ranks 65 (17 impr); check intent before a new post | done 2026-12-03 (metadata + question H2s); judge 12-09 |
| H | REFRESH lien-waivers-explained for "lien waiver form" | refresh | KP 2026-11-29: lien waiver / lien waiver form 1K-10K each | done 2026-12-15 (metadata + question H2s); judge 12-21 |
| M | REFRESH time-and-materials-vs-fixed-price-contract for "fixed price vs time and material" | refresh | GSC 2026-11-29: 31 impr at 48.8, page 72 impr at 40.9; GSC 12-16: 90 @47.3 | done 2026-12-16; judge 12-24 |
| H | change order template (copyable, filled-in) | template | KP 2026-11-24: "change order template" 1K-10K; check overlap with change-order-form-guide (47 impr, pos 30.7): maybe refresh that post for this query instead | used 2026-11-26 |
| H | construction proposal template | template | KP: 1K-10K; distinct from scope of work and estimate template; link estimate-vs-quote-vs-bid | used 2026-11-26 |
| H | subcontractor agreement: what to include (checklist) | template | KP: subcontractor agreement / contract 1K-10K each; not legal advice; app: subcontracts (Premium) | used 2026-11-26 |
| H | certificate of completion (construction) template | template | KP: certificate of completion 1K-10K, construction variant 100-1K | used 2026-11-26 |
| M | net 30 invoice: what it means for contractors | question | KP: net30 1K-10K, net 30 invoice 100-1K; "net 30 vs due on receipt" row below | used 2026-11-26 |
| M | HVAC service call pricing: flat fee vs hourly | comparison / trade | KP: 100-1K (service call cost, average hvac service call cost); write for HVAC contractors, no invented prices | used 2026-12-03 |
| M | HVAC invoice template | template / trade | KP: 100-1K; model: free-electrical-invoice-template | used 2026-11-29 |
| M | bid proposal / contractor bid template | template | KP: 100-1K each; link estimate-vs-quote-vs-bid | used 2026-11-29 |
| H | REFRESH how-to-calculate-job-profit-margin for "markup vs margin" | refresh | KP: markup vs margin 1K-10K; post ranks ~60 for "job margin" (54 impr) | done 2026-11-29 (metadata + question H2s); judge 12-05 |
| H | work order examples (filled-in, by trade) | template | data 2026-11-20: "work order example" 7, "example of work order" 5, "work order sample"; work-order-template ranks 55; distinct intent: examples, link to the template | used 2026-11-22 |
| H | can construction contracts and change orders be signed electronically (is it legally binding) | question | data 2026-11-20: question queries rank 2-3.5; rules vary, not legal advice; check overlap with e-signatures-for-contractors first (maybe extend that post instead) | todo |
| M | what is a good job margin for small contractors | question | data 2026-11-20: "job margin" 26 impr at pos 55; no invented benchmarks; overlap check with the profit margin post | todo |
| H | how to write a scope of work for a construction job (template) | template | dry run 2026-11-15 | drafted |
| H | what to do when a client won't pay a contractor | how-to | reminders, demand letter, lien, small claims; rules vary | used 2026-11-17 |
| H | contractor deposit: how much can you ask for | question | states limit deposits differently; no invented %; formula + examples | used 2026-11-22 |
| H | past-due invoice letter / payment reminder templates for contractors | template | 3 tones: friendly, firm, final | used 2026-11-17 |
| H | estimate vs quote vs bid vs proposal: what is the difference | question | KP 1K-10K | used 2026-11-24 |
| H | estimate vs invoice: what is the difference | question | links to both generators | used 2026-11-17 |
| H | how to follow up on an estimate (scripts and timing) | how-to | | used 2026-11-17 |
| H | contractor payment schedule template (milestone billing) | template | KP 100-1K | used 2026-11-24 |
| H | punch list template for contractors and how to run one | template | KP 1K-10K | used 2026-11-24 |
| H | job closeout checklist for contractors | template | warranty, final invoice, lien waiver, photos | used 2026-11-20 |
| H | time and materials vs fixed price contract | comparison | when each fits, examples | used 2026-11-20 |
| H | cost-plus contract explained for small contractors | comparison | KP 1K-10K | used 2026-11-24 |
| H | how to estimate a painting job (labor, materials, prep) | how-to / trade | method + worked example, no invented rates | used 2026-11-20 |
| H | how to estimate a roofing job (squares, waste, tear-off) | how-to / trade | link /for/roofers | used 2026-11-22 |
| H | how to estimate a deck / fence / landscaping job | how-to / trade | deck used 2026-11-24; KP 12-15: fence estimate 1K-10K, landscaping estimate 100-1K | used 2026-12-15 |
| H | HVAC service call pricing: flat rate vs hourly | comparison / trade | link /for/hvac | used 2026-12-03 |
| M | free HVAC / roofing / painting / landscaping / handyman invoice template (one per trade) | template | model: free-plumbing-invoice-template; KP 2026-11-29: each 100-1K | HVAC, roofing, handyman used 2026-11-29; painting, landscaping used 2026-12-03 |
| M | how to set your labor rate (burden, overhead, billable hours) | how-to | formula and example | used 2026-11-20 |
| M | how much markup to put on materials | question | markup vs margin link, no fixed "right" number | todo |
| M | retainage explained for subcontractors | question | KP 1K-10K | used 2026-11-24 |
| M | progress billing / schedule of values step by step | how-to | | used 2026-11-22 |
| M | net 30 vs due on receipt for contractors | question | covered by invoice-payment-terms | used 2026-12-20 |
| M | how to take job-site photos that protect you (before, during, after) | checklist | | used 2026-11-24 |
| M | final walkthrough checklist (client walkthrough before final payment) | template | KP 12-15: 100-1K; check overlap with punch list, closeout and certificate of completion posts | used 2026-12-16 |
| M | how to schedule multiple jobs and crews | how-to | | todo |
| M | how to track leftover materials and tools (small contractor inventory) | how-to | | todo |
| M | do contractors charge sales tax on labor and materials | question | varies by state; point to state tax office; no invented rates | todo |
| M | late fee clause wording for contractor invoices | template | KP 12-15: late fee on invoice 100-1K | used 2026-12-15 |
| M | contractor quote request form: what to ask before you bid | template | | todo |
| L | free invoice generator vs invoicing software for contractors | comparison | | todo |
| L | how to turn a phone call into an estimate in 10 minutes | how-to | AI assistant angle | todo |
| L | how to write a change order for a handyman job (example) | how-to / trade | | todo |

## Daily entries

### 2026-12-23 (published: 4 articles; no improvements, no data review)
Usage at start: weekly 85% (all models), Fable weekly 0% (information only).
Topics (Keyword Planner volumes from the 12-22 backlog rows, US): demand letter for payment 1K-10K, request for information
(RFI) construction 1K-10K, how to number invoices 100-1K, flooring estimate 100-1K. No fresh Search Console query pull today.
SERP check (WebSearch summaries): demand letter = Levelset, Siteline, Template.net, LegalTemplates (generic or lien-focused);
RFI = Autodesk, Smartsheet, Procore (vendor templates/logs); invoice numbering = QuickBooks, Stripe, FreshBooks, Wise, Jobber
(generic); flooring = Houzz Pro, FreshBooks, Joist, Invoice Owl (calculators). Ours add: a contractor-sequence of reminders
before the demand and a short sample letter with attachments; a filled-in RFI with a suggested-answer line and an RFI log;
a numbering plan per document type with a kitchen job across deposit/progress/final and void rules; a flooring estimate with
the math checked (294 sq ft, 17 boxes, direct cost 2,578.60, 25% markup = 3,223.25, 20% margin, 10.96 per sq ft).
Product claims: said plainly there is no RFI form; no claim of auto-numbering (only that each document has a number).

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | demand-letter-for-payment | demand letter for payment | template | https://www.contractordocs.app/blog/demand-letter-for-payment | 200, title, JSON-LD ok, in sitemap | HTTP 200 (102 URLs) | requested | not submitted |
| 2 | rfi-request-for-information-construction | construction rfi | question / template | https://www.contractordocs.app/blog/rfi-request-for-information-construction | 200, title, JSON-LD ok, in sitemap | HTTP 200 | PENDING-INDEX (Quota exceeded) | not submitted |
| 3 | how-to-number-invoices | how to number invoices | question | https://www.contractordocs.app/blog/how-to-number-invoices | 200, title, JSON-LD ok, in sitemap | HTTP 200 | PENDING-INDEX | not submitted |
| 4 | how-to-estimate-a-flooring-job | how to estimate a flooring job | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-flooring-job | 200, title, JSON-LD ok, in sitemap | HTTP 200 | PENDING-INDEX | not submitted |

Notes: Post 1 was pushed alone (d82c81f); posts 2 to 4 were committed one by one and pushed together (22da48e) after one
tsc/build/seo:check run (99 -> 102 pages), not one push each. Google: after 1 accepted request the next one showed "Quota
exceeded" (the shared daily quota was probably used earlier today); the 3 other URLs are pending-index for the next run.
NOT DONE today (next run first): H1 improvements of existing pages and the data review due 12-23 (needs a Search Console
pull; also judge the 12-15/12-16 refreshes and the 12-22 proposal/invoice refreshes on 12-28). Bing: not opened; still
needs the owner to sign in with the account that holds the site (IndexNow covers Bing). Related lists of older posts were
not extended (the two closest, past-due letter and client-wont-pay, already had 3 entries).

### 2026-12-22 (published: 4 articles + 2 improvements)
Usage at start: weekly 59% (all models), Fable weekly 0%, no 5-hour window reported (information only). No run on 12-21.
The PC was restarted at 19:21, after post 1 was live; the same session continued. Nothing was lost or published twice.
Topics and data: Search Console (28 days: 19 clicks, 9.72K impressions, CTR 0.2%, position 38.8; 88 indexed, 2 not) had no
strong query without a page, so the topics come from Keyword Planner (US, read today, 53 keywords): plumbing estimate
template 100-1K (+900% in 3 months), drywall estimate 100-1K, AIA billing 1K-10K, purchase order vs invoice 100-1K (+900%).
The other volumes are in the backlog rows marked "KP 12-22".
SERP check (WebSearch, summaries only): plumbing = vendor download pages (ServiceTitan, Jobber, FreshBooks, Housecall Pro);
drywall = Fine Homebuilding, Jobber, Method, FieldPulse guides; AIA = Procore, Autodesk, Trimble, AIA's own tutorial;
PO vs invoice = generic accounting pages (Bill.com, FreshBooks, Tipalti, Sage). Ours add: a repipe and a small service
estimate whose sums are checked, who-repairs-the-wall wording and a customer-supplied fixture section; a basement carried
from square feet to a total with finish levels in plain words; one pay application with a change order, stored materials and
retainage that ties out on both pages; both sides of a PO for a contractor (supplier and property manager).
Product claims checked: PDF download needs a free account (GeneratorPage), good/better/best options and price book
(for-plumbers), Quick measure Room mode (for-painters), progress billing subtracts earlier billing (for-remodelers), sent
purchase orders count as job cost (for-remodelers). Said plainly: no official G702/G703 forms; the client's PO number goes
in the invoice notes (there is no PO field on invoices).

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | plumbing-estimate-template | plumbing estimate template | template / trade | https://www.contractordocs.app/blog/plumbing-estimate-template | 200, title, JSON-LD ok, in sitemap | HTTP 200 (98 URLs) | requested | not submitted (see notes) |
| 2 | how-to-estimate-a-drywall-job | drywall estimate | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-drywall-job | 200, title, JSON-LD ok, in sitemap | HTTP 200 (98 URLs) | requested | not submitted (see notes) |
| 3 | aia-billing-pay-application | AIA billing | how-to | https://www.contractordocs.app/blog/aia-billing-pay-application | 200, title, JSON-LD ok, in sitemap | HTTP 200 (98 URLs) | requested | not submitted (see notes) |
| 4 | purchase-order-vs-invoice | purchase order vs invoice | comparison | https://www.contractordocs.app/blog/purchase-order-vs-invoice | 200, title, JSON-LD ok, in sitemap | HTTP 200 (98 URLs) | requested | not submitted (see notes) |

Improved https://www.contractordocs.app/blog/construction-proposal-template: title "Construction Proposal Template + 2 Sample
Contractor Proposals", description, answer, a fill-in template, a second full sample (bathroom by phase), FAQ, updated
2026-12-22 (because: 855 impr @61.1, 0 clicks; "sample contractor proposal" 69 @62.8, "contractor proposal template" 53 @66.1,
"contractor proposal example" 43 @57.3, "contractor proposal sample" 43 @63.4). Google: request accepted. Judge 12-28.
Improved https://www.contractordocs.app/blog/how-to-write-a-construction-invoice: title "Contractor Invoice Template: Copy,
Fill In, Send (+ Example)", description, answer, a blank invoice to copy, updated 2026-12-22 (because: 83 impr @17.8, 0
clicks; "contractor invoice template" KP 1K-10K). Google: request accepted. Judge 12-28.
Related lists: plumbing invoice and plumbing scope -> plumbing estimate; material takeoff and painting estimate -> drywall;
progress billing and retainage -> AIA billing; contractor purchase orders and estimate vs invoice -> PO vs invoice.
Checks: lint, tsc, build and seo:check before every push (94 -> 98 pages). Pushes: b7708ad, e59acfc, b551025, b3ebdd4,
fb03d7f, cb16cb8 (fast-forward). Note: the message of fb03d7f also names the invoice guide, but that change is in cb16cb8.
Google: 6 accepted, no quota message. If no dialog appears after "Request indexing", look for "Indexing requested" next to the
button before clicking again. Bing: Webmaster Tools was signed out; during the run someone signed in, but that account shows
"Welcome, add your site" with no site in it. The import from Search Console was NOT clicked (it grants account access: owner's
decision). IndexNow HTTP 200 covers Bing. Chrome disconnected once after the restart; a new tab fixed it.
Data review: not due (next 2026-12-23).

### 2026-12-20 (published: 4 articles + 2 improvements + data review)
Usage at start: weekly 31% (all models), Fable weekly 0%, no 5-hour window reported (information only). No runs on
12-17, 12-18 or 12-19; nothing unpublished was waiting. First action: the pending-index request for
https://www.contractordocs.app/blog/e-signatures-for-contractors (accepted).
Topics and data: Search Console (28 days) had no strong query without a page (the top queries all have posts), so the
topics come from Keyword Planner (US, read today): concrete estimate 1K-10K, construction contract template 1K-10K,
invoice payment terms 100-1K (backlog), electrical estimate template 100-1K. Other volumes in `metrics/2026-12-20.md`.
SERP check (WebSearch, summaries only): concrete = Procore, Houzz Pro, Jobber, Housecall Pro guides (site visit, cubic
yards, labor, overhead); contract template = form/e-sign vendors (Adobe, Docusign, Levelset, PandaDoc, Jotform) and US DOT
pages; payment terms = PayPal, Xero, Sage, FreshBooks, Wise generic small-business pages; electrical estimate = vendor
download pages (ServiceTitan, Jobber, FreshBooks, Housecall Pro, Simpro). Ours add: contractor-specific term choices by
client type with copyable wording for 4 situations; a filled-in 200 A panel + EV circuit estimate whose math adds up and a
"left off" checklist; a 12 x 16 patio estimate and a driveway thickness comparison with the cubic-yard math; a 16-clause
contract outline with sample wording, a filled-in 30/40/30 payment table and home improvement contract cautions.
Product claims checked: due-date choices in setup (lib/setup/moneyDefaults.ts: on receipt, 7, 14, 15, default 30),
estimate terms and invoice late-fee wording (components/setup/SetupSteps.tsx), Pay now goes to the contractor's own
PayPal/Square/Stripe/bank link and ContractorDocs does not process cards (compare pages; the first draft said "pay by
card", fixed before commit), price book kits, Convert to invoice and signed estimates lock (for-electricians), Quick
measure Volume mode (for-landscapers), proposal tabs and payment schedule (construction-proposal-template). The contract
post says plainly that ContractorDocs does not generate legal contracts.

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | invoice-payment-terms | invoice payment terms | question / template | https://www.contractordocs.app/blog/invoice-payment-terms | 200, title, JSON-LD ok, in sitemap | HTTP 200 (94 URLs) | requested | not submitted (signed out) |
| 2 | electrical-estimate-template | electrical estimate template | template / trade | https://www.contractordocs.app/blog/electrical-estimate-template | same | same | requested | same |
| 3 | how-to-estimate-a-concrete-job | concrete estimate | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-concrete-job | same | same | requested | same |
| 4 | construction-contract-template | construction contract template | template | https://www.contractordocs.app/blog/construction-contract-template | same | same | requested | same |

Improved https://www.contractordocs.app/blog/best-ai-tools-for-contractors: new section "Which AI estimating tools let
you make a draft before you pay?" (table + Free plan facts), FAQ "Can AI build an estimate from my notes or a voice
memo?", description, updated 2026-12-20 (because: 288 impr @12, 1 click; queries are AI-assistant questions such as
"which ai construction scheduling tools let me generate a draft before paying?" 14 @6). Google request accepted.
Improved https://www.contractordocs.app/blog/change-order-form-guide: H2 "How do you write a change order?", new section
"change order request vs change order" with a table incl. field change orders, FAQ "What is a change order request?",
keyword, updated 2026-12-20 (because: 125 impr @18, 0 clicks; "change orders" 14 @19, "field change order" 5 @12,
"change order request" 5 @16, "how to write a change order" 5 @20). Google request accepted.
Related lists: net-30 -> invoice payment terms; free electrical invoice template -> electrical estimate; material takeoff
-> concrete; construction proposal template -> construction contract.
Checks: lint after each post; tsc, build and seo:check before every push (90 -> 94 pages). Pushes: 02f5ac7, 6e4f883,
019ad6b, cb0cc7e, 128307f (fast-forward). Google: 7 accepted (e-signatures, 4 posts, 2 improvements), no quota message.
Bing: Webmaster Tools signed out (needs the owner); IndexNow HTTP 200 covers Bing. Data review: `metrics/2026-12-20.md`.
Chrome dropped its connection twice for a few seconds; retried and continued.

### 2026-12-16 (published: 4 articles + 2 improvements)
Usage at start: weekly 74% (all models), Fable weekly 0%, no 5-hour window reported (information only).
First action: the pending-index request for https://www.contractordocs.app/blog/lien-waivers-explained (accepted).
Topics and data: plumbing scope of work template = Search Console 34 impr @23.5 (28 days, no focused page; KP 10-100);
Keyword Planner (US, read today, "Get search volume and forecasts", location switched from Morocco to United States):
construction schedule template 100-1K, final walkthrough checklist 100-1K, material takeoff 100-1K; also invoice payment
terms 100-1K, invoice terms and conditions 100-1K, construction daily log 100-1K (backlog); 10-100: electrical scope of
work, how much to markup materials, construction warranty letter.
SERP check (WebSearch, summaries only): plumbing scope = vendor templates (ServiceTitan, Housecall Pro, ClickUp, Tradify,
Simpro); construction schedule = spreadsheet/Gantt template galleries (Smartsheet, Procore, Vertex42, Mastt); final
walkthrough = mostly home-buyer pre-closing lists (Redfin, This Old House, Zillow) plus an NAHB QC form; material takeoff
= Autodesk, Trimble, Procore, ProjectManager explainers. Ours add: two filled-in plumbing scopes and an exclusions
checklist; a dated kitchen-remodel schedule built backwards plus a two-week look-ahead; the contractor-run walkthrough
(pre-walk, room table, sorting found items, handover table, holdback wording); takeoff worked examples whose math adds up
(room drywall/paint/baseboard, concrete pad in cubic yards) and a mistakes list.
Product claims checked: Proposal section Scope tab and saved scope templates (scope post), Punch list tab with done/
verified and photos (punch list post), work order completion sign-off (closeout post), job calendar with assigned worker
and pipeline board, no dispatch/route/GPS (compare pages), Quick measure Room/Roof/Volume modes and price book kit parts
(trade landing pages). The schedule post says plainly that ContractorDocs has no Gantt chart.

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | plumbing-scope-of-work-template | plumbing scope of work template | template / trade | https://www.contractordocs.app/blog/plumbing-scope-of-work-template | 200, title, JSON-LD ok, in sitemap | HTTP 200 | requested | submitted |
| 2 | construction-schedule-template | construction schedule template | template | https://www.contractordocs.app/blog/construction-schedule-template | same | HTTP 200 | requested | submitted |
| 3 | final-walkthrough-checklist | final walkthrough checklist | template / checklist | https://www.contractordocs.app/blog/final-walkthrough-checklist | same | HTTP 200 | requested | submitted |
| 4 | material-takeoff | material takeoff | how-to | https://www.contractordocs.app/blog/material-takeoff | same | HTTP 200 (90 URLs) | requested | submitted |

Improved https://www.contractordocs.app/blog/time-and-materials-vs-fixed-price-contract: title "Fixed Price vs Time and
Materials: Which Should You Use?", description, answer starts "Fixed price vs time and materials comes down to risk",
6 H2s as questions, keywords, updated 2026-12-16 (because: 28 days "fixed price vs time and material" 90 @47.3, "time and
materials vs fixed fee" 35 @47.3, "time and materials vs fixed price" 25 @43.7; page 319 impr @39.3, 0 clicks). Google
request accepted. Judge 12-24.
Improved https://www.contractordocs.app/blog/e-signatures-for-contractors: title "E-Sign Contracts: Electronic Contract
Signing for Contractors", description, answer, keywords, 5 H2s as questions, updated 2026-12-16 (because: "electronic
contract signing" 23 @42.4, "esign contract" 23 @56.3, "esign contracts" 20 @49.3, "construction contract e signature" 22
@79.6; page 364 impr @43.1, 0 clicks). Google request: QUOTA EXCEEDED -> pending-index.
Related lists: general scope post -> plumbing scope; payment schedule -> construction schedule; punch list and job
closeout -> final walkthrough; construction estimate template -> material takeoff.
Checks: lint after each post; tsc, build and seo:check before every push (87 -> 90 pages). Pushes: 3664f41, 33d7982,
9a8e1cc, 8f71155, 1f5c4ef (fast-forward). Posts 2, 3 and 4 were lengthened to pass the 1200-word minimum (look-ahead
section, return-visit paragraph, common-mistakes section). Takeoff example fixed before publishing (corner bead does not
belong in a four-inside-corner room; replaced with baseboard). Google: 6 accepted (lien waiver + 4 posts + T&M), quota
on the 7th. Bing: Submit URLs, 6 URLs, success.

### 2026-12-15 (published: 4 articles + 2 improvements + data review)
Usage at start: weekly 69% (all models), Fable weekly 0%, no 5-hour window reported (information only). No runs from
2026-12-04 to 2026-12-14 (nothing unpublished was waiting; the review due 12-06 was done today).
Topics and volumes (Keyword Planner, US, read today): fence estimate 1K-10K; contractor receipt template 100-1K (plus
Search Console "handyman receipt template" 36 impr @44.6, "handyman bill template" 16); late fee on invoice 100-1K;
landscaping estimate 100-1K.
SERP check (WebSearch, summaries only): all four are vendor pages (Jobber, Houzz Pro, JobNimbus, InvoiceOwl; Bill.com,
Smallpdf, Invoice2go, InvoiceFly; Wise, FreshBooks, QuickBooks, Hiveage; Houzz Pro, Joist, Connecteam). Ours add worked
examples whose numbers add up (150-ft fence with picket math, deposit/final/cash receipts, monthly late-fee table with a
part payment, front-bed renovation with cubic-yard math plus a maintenance contract), copyable wording and checklists.
Product claims checked: receipt fields and payment methods (components/forms/documentFields.ts), Mark as paid creates
the receipt (for-handyman, for-plumbers), "Add late-fee wording" button in setup (components/setup/SetupSteps.tsx; the app
does not calculate late fees), reminders at due date + 7 + 14 days (for-electricians), Quick measure and repeating
invoices (for-landscapers), Measure button (deck post).

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | how-to-estimate-a-fence-job | fence estimate | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-fence-job | 200, title, JSON-LD ok, in sitemap | HTTP 200 | requested | submitted |
| 2 | contractor-receipt-template | contractor receipt template | template | https://www.contractordocs.app/blog/contractor-receipt-template | same | HTTP 200 | requested | submitted |
| 3 | late-fee-on-invoice | late fee on invoice | question / template | https://www.contractordocs.app/blog/late-fee-on-invoice | same | HTTP 200 | requested | submitted |
| 4 | how-to-estimate-a-landscaping-job | landscaping estimate | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-landscaping-job | same | HTTP 200 | requested | submitted |

Improved https://www.contractordocs.app/blog/past-due-invoice-letter-templates-for-contractors: title "Past Due Invoice
Letter: 3 Templates, Friendly to Final", description, answer starts "A past due invoice letter is", 7 H2s as questions,
new section on 60/90 days past due letters, link to the late fee post, updated 2026-12-15 (because: 352 impressions,
0 clicks, position 18.8; "past due invoice letter" 79 @24.3, "past due notice" 22 @12.2). Google request accepted.
Improved https://www.contractordocs.app/blog/lien-waivers-explained: title "Lien Waiver Form: The 4 Types and When to Sign
Each", description, answer, keywords, 5 H2s as questions, updated 2026-12-15 (because: "lien waiver form" 1K-10K).
Google request: QUOTA EXCEEDED -> pending-index.
Also requested: https://www.contractordocs.app/blog/how-to-write-a-construction-invoice (pending from 12-03; it is indexed).
Related lists: deck estimate -> fence; handyman invoice -> receipt; net 30 -> late fee; landscaping invoice -> landscaping estimate.
Data review: `metrics/2026-12-15.md` (Google 28 days: 15 clicks, 8.36K impressions, CTR 0.2%, position 40.6; 80 pages
indexed, 2 discovered; Bing: 1 click, 128 impressions).
Checks: lint, tsc, build and seo:check (83 -> 86 pages) passed before every push. Pushes: fbe788d, 87efc96, 3836c62,
438f21c, e7d74c2 (fast-forward). Google: 6 accepted, quota on the 7th. Bing: Submit URLs 6 URLs, success.

### 2026-12-03 (published: 3 articles + 2 improvements + data review)
Usage at start: weekly 2% (all models), Fable weekly 0%, no 5-hour window reported (information only). No entries for
2026-11-30 to 2026-12-02: the 12-02 run committed painting-invoice-template and landscaping-invoice-template locally and
left hvac-service-call-pricing written but uncommitted, then stopped without pushing or logging. Today's run checked the
HVAC draft (lint OK; changed "Pay now button" to "your own payment link" to match for-hvac.ts), committed it and
published all three. Their `date` stays 2026-12-02 (the day they were written).
Topics and volumes (Keyword Planner, US, English, read 2026-11-24/11-29): hvac service call pricing 100-1K; painting
invoice template 100-1K; landscaping invoice template 100-1K.
Only 3 new posts: Keyword Planner could not be reopened today (the click in Google Ads needed a browser approval that
nobody answered in this unattended run), and every remaining topic with a known volume already has a post
("construction invoice template", "lien waiver form") or overlaps one. A data-backed improvement was done instead of a
thin 4th post.

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | hvac-service-call-pricing | hvac service call pricing | comparison / trade | https://www.contractordocs.app/blog/hvac-service-call-pricing | 200, title, JSON-LD ok, in sitemap | HTTP 200 (82 URLs) | requested | IndexNow only (signed out) |
| 2 | painting-invoice-template | painting invoice template | template | https://www.contractordocs.app/blog/painting-invoice-template | same | same | requested | IndexNow only |
| 3 | landscaping-invoice-template | landscaping invoice template | template | https://www.contractordocs.app/blog/landscaping-invoice-template | same | same | requested | IndexNow only |

Improved https://www.contractordocs.app/blog/free-electrical-invoice-template: title "Electrical Invoice Template (Free)
+ Electrician Samples", description, answer starts "An electrical invoice template (an electrician invoice template)",
first H2 "What should an electrical invoice template include?", keywords, updated 2026-12-03 (because: 411 impressions,
0 clicks, position 36.8; top query "electrical invoice template" 68 @44.6). Google request accepted (after one "Something
went wrong" retry).
Improved https://www.contractordocs.app/blog/how-to-write-a-construction-invoice: title "Construction Invoice Template:
What to Include (+ Example)", description, answer starts with "A construction invoice template (or contractor invoice
template)", 6 H2s as questions, keywords, updated 2026-12-03 (because: "construction invoice template" and "contractor
invoice template" 1K-10K each, page ranked ~65). Google request: QUOTA EXCEEDED -> pending-index.
Data review: `metrics/2026-12-03.md` (Google 28 days: 7 clicks, 3.96K impressions, CTR 0.2%, position 41.5; 76 pages
indexed, 3 not indexed).
Checks: lint, tsc, build, seo:check (82 pages) passed before each push. Pushes: 32b28db, f0ca1f0 (fast-forward).
Bing: Webmaster Tools still shows the signed-out page (owner must sign in). IndexNow HTTP 200.

### 2026-11-29 (published: 4 articles + 1 improvement + data review)
Usage at start: weekly 62% (all models), Fable weekly 0%, no 5-hour window reported (information only). No entries for
2026-11-27 and 2026-11-28 (nothing from those days on origin/main or on this branch; the review due 11-27 was done today).
Topics and volumes (Keyword Planner, US, English, read today): hvac invoice template 100-1K, roofing invoice template
100-1K, handyman invoice template 100-1K, contractor bid template / bid proposal template / construction bid template
100-1K each. Search Console 28 days (11/11-11/27): 4 clicks, 2.23K impressions, CTR 0.2%, position 40 (7 days: 1 click,
1.1K impressions, position 43.6). Snapshot: `metrics/2026-11-29.md`.
SERP check (WebSearch, summaries only): all four are vendor template pages (QuickBooks, FreshBooks, Wave, Xero, Jobber,
Housecall Pro, ServiceTitan, Smartsheet, PandaDoc, Proposify). Ours add trade-specific field tables (diagnostic fee,
refrigerant, serials; estimate reference, decking change orders, deposit; minimum charge, supplied-by-customer), filled-in
examples whose numbers add up, copyable templates and checklists. The bid post is about bidding to a GC/owner's bid
package (addenda, alternates, unit prices, validity), distinct from the proposal post.

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | hvac-invoice-template | hvac invoice template | template | https://www.contractordocs.app/blog/hvac-invoice-template | 200, title, JSON-LD ok, in sitemap | HTTP 200 (76 URLs) | requested | IndexNow only (signed out) |
| 2 | roofing-invoice-template | roofing invoice template | template | https://www.contractordocs.app/blog/roofing-invoice-template | same | HTTP 200 (79 URLs) | requested | IndexNow only |
| 3 | handyman-invoice-template | handyman invoice template | template | https://www.contractordocs.app/blog/handyman-invoice-template | same | HTTP 200 (79 URLs) | requested | IndexNow only |
| 4 | contractor-bid-template | contractor bid template / bid proposal template | template | https://www.contractordocs.app/blog/contractor-bid-template | same | HTTP 200 (79 URLs) | requested | IndexNow only |

Improved https://www.contractordocs.app/blog/how-to-calculate-job-profit-margin: title "Markup vs Margin: How to
Calculate Job Profit Margin", description, answer starts with "Markup vs margin", 5 H2s rephrased as questions ("What is
the difference between markup and margin?", "How do you calculate job margin? A worked example"...), keywords, updated =
2026-11-29 (because: 113 impressions, 0 clicks, position 58.9; "job margin" 87 impressions at 66.2; "markup vs margin"
1K-10K). Google request accepted. Judge at the 12-05 review.
Related lists: plumbing invoice -> HVAC invoice; roofing estimate -> roofing invoice; labor rate -> handyman invoice;
estimate vs quote vs bid -> contractor bid template.
Checks: lint after each post; tsc before post 1 and before the last push; build and seo:check before every push (79
pages). Pushes: eff4145, f99ef31, 10c2988, 4d3b65e (fast-forward). Posts 3 and 4 had to be lengthened (lint minimum 1200
words): a "notes" section and a "follow up on a bid" section.
Google: 5 requests accepted, no quota message. Bing: Webmaster Tools signed out (owner action needed); IndexNow HTTP 200.
Product claims checked in content/landing/pages/for-hvac.ts, for-roofers.ts, for-handyman.ts (Repeat this invoice,
Measure for squares, deposit invoice conversion, Before/after report, Copy to another job, Pay now link, Mark as paid).
The bid post says ContractorDocs is not a bid-board service.

### 2026-11-26 (published: 4 articles + 1 improvement)
Usage at start: weekly 0% (all models), no 5-hour window reported (information only). No entry for 2026-11-25 (nothing
from that day on origin/main or on this branch).
Topics and volumes (Keyword Planner, US, English, read 2026-11-24): certificate of completion 1K-10K (construction
variant 100-1K), construction proposal template 1K-10K, subcontractor agreement / contract 1K-10K, net30 1K-10K (net 30
invoice 100-1K). Keyword Planner was not reopened today (two-day-old volumes, enough backlog rows).
Search Console 28 days (11/11-11/24): 4 clicks, 1.69K impressions, CTR 0.2%, position 39; overview shows 59 pages
indexed, 4 not indexed.
SERP check (WebSearch, search summaries only, no page fetched): template sites and software vendors rank (Sitemate,
Mastt, Certifier; Smartsheet, ClickUp, PandaDoc, Jobber; JobNimbus, Knowify; Invoice Simple, InvoiceOwl, Sage). Our posts
add copyable field tables, invented examples whose numbers add up, wording to copy, checklists and state-rules caution.

| # | Slug | Target query | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | certificate-of-completion-construction | certificate of completion construction | template | https://www.contractordocs.app/blog/certificate-of-completion-construction | 200, title, JSON-LD ok, in sitemap | HTTP 200 | requested | Submitted |
| 2 | construction-proposal-template | construction proposal template | template | https://www.contractordocs.app/blog/construction-proposal-template | same | same | requested | Submitted |
| 3 | subcontractor-agreement-checklist | subcontractor agreement | checklist | https://www.contractordocs.app/blog/subcontractor-agreement-checklist | same | same | requested | Submitted |
| 4 | net-30-invoice-for-contractors | net 30 invoice | question | https://www.contractordocs.app/blog/net-30-invoice-for-contractors | same | same | requested | Submitted |

Improved https://www.contractordocs.app/blog/change-order-form-guide: new title "Change Order Template for Contractors
(Free, With Example)", description, answer, copyable "Change order template" section, 3 H2s phrased as questions,
keywords, updated = 2026-11-26 (because: 59 impressions, 1 click, position 28.7; "change orders" 25 impressions at 35;
"change order template" 1K-10K and the page had no copyable template). Judge at the review after next.
Checks: lint, tsc (before post 1; later posts add only typed content, covered by each build), build and seo:check
(75 pages) green. Final push 047f4c4. IndexNow after the last push: 75 URLs, HTTP 200.
Google: 8 requests accepted, no quota message (4 new posts, change order guide, electrician invoice page,
/estimate-generator, home). Already indexed, so not requested: the 7 posts of 2026-11-24.
Product claims checked in components/help/helpContent.ts (proposals, subcontracts and papers on Premium, reminders).
The certificate post states that ContractorDocs has no certificate of completion document type.

### 2026-11-24 (published: 7 articles + 1 improvement; method switched to the Framitor way)
Usage at start: 5-hour 22%, weekly 90% (information only). The owner stopped the timer run at its first command, asked
why posts were missing and why the routine is worse than the Framitor SEO job, then said "Yes, upgrade and run".
- Missed days found: 2026-11-21 (run finished, published nothing, no log), 2026-11-23 (run wrote 3 posts, committed 2
  and left the punch list post uncommitted and 125 words short; nothing pushed; no log; the data review due that day was
  skipped). Today published those 3 too (dates set to 2026-11-24).
- Procedure upgraded (DAILY_PROCEDURE.md "The method", B, "Order of work", E Googlebot check, H1) and the timer prompt
  (scheduled task SKILL.md) updated to match.
| # | Slug | Target query (US volume, Keyword Planner) | Intent | URL | Live (Googlebot) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | punch-list-template-for-contractors | punch list (1K-10K) | template | https://www.contractordocs.app/blog/punch-list-template-for-contractors | 200, title, JSON-LD ok, in sitemap | 71 URLs, HTTP 200 | Quota Exceeded: pending-index | Submitted |
| 2 | job-site-photos-for-contractors | job site photos for contractors (not measured) | checklist | https://www.contractordocs.app/blog/job-site-photos-for-contractors | same | same | pending-index | Submitted |
| 3 | how-to-estimate-a-deck-job | deck estimate (100-1K) | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-deck-job | same | same | pending-index | Submitted |
| 4 | cost-plus-contract-for-contractors | cost plus contract (1K-10K) | comparison | https://www.contractordocs.app/blog/cost-plus-contract-for-contractors | same | same | pending-index | Submitted |
| 5 | estimate-vs-quote-vs-bid | estimate vs quote / quote vs estimate (1K-10K each) | question | https://www.contractordocs.app/blog/estimate-vs-quote-vs-bid | same | same | pending-index | Submitted |
| 6 | retainage-in-construction | retainage in construction (1K-10K) | how-to | https://www.contractordocs.app/blog/retainage-in-construction | same | same | pending-index | Submitted |
| 7 | construction-payment-schedule-template | construction / contractor payment schedule (100-1K each) | template | https://www.contractordocs.app/blog/construction-payment-schedule-template | same | same | pending-index | Submitted |
Improved: https://www.contractordocs.app/blog/free-electrical-invoice-template: H2s use the searched words (sample,
example, "What should an electrician invoice include?"), new self-employed electrician section, description and
keywords (because: 167 impressions, 0 clicks, "electrician invoice sample" pos 23.3, "electrician invoice example" 29.6,
"invoice template electrician" 18.7). updated = 2026-11-24. Bing submitted; Google pending-index.
Notes:
- SERP check (WebSearch) before writing: Procore, Autodesk, NetSuite, FreshBooks, Jobber dominate these queries; our
  posts add worked examples with numbers, copyable tables and wording, small-contractor focus, state-rules caution.
- Product claims checked in components/help/helpContent.ts (proposals/payment schedule presets, job costing/Bill T&M,
  subcontracts with retainage (Premium), punch lists on every plan). No invoice-level retainage feature exists: the
  retainage post says so implicitly (ledger table) and does not claim one.
- Pushes: c5f9b2c (punch list + dates), 8246995 (cost-plus), 5eb8bcb (estimate vs quote, retainage), 740ae80 (payment
  schedule + electrician improvement). The last push first failed with GitHub "Internal Server Error", then worked.
  Posts 2 and 3 of the new ones were pushed together (one build) to save time.
- Keyword Planner opened in Morocco / French by default: switched to United States / English before reading.
- Related lists: T&M -> cost-plus, progress billing -> retainage, estimate vs invoice -> estimate vs quote, deposit ->
  payment schedule.

### 2026-11-22 (published: 4 articles; no data review, next due 2026-11-23)
Usage at start: 5-hour 49%, weekly 62% (information only). No entry existed for 2026-11-21 (no run that day).
| # | Slug | Target query | Intent | URL | Live (HTTP) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | work-order-examples-for-contractors | work order examples | template | https://www.contractordocs.app/blog/work-order-examples-for-contractors | 200, title correct, in sitemap | 60 URLs, HTTP 200 | Indexing requested | Submitted |
| 2 | how-to-estimate-a-roofing-job | how to estimate a roofing job | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-roofing-job | same | same | Indexing requested | Submitted |
| 3 | how-much-deposit-can-a-contractor-ask-for | how much deposit can a contractor ask for | question | https://www.contractordocs.app/blog/how-much-deposit-can-a-contractor-ask-for | same | same | Indexing requested | Submitted |
| 4 | progress-billing-schedule-of-values-for-contractors | progress billing schedule of values | how-to | https://www.contractordocs.app/blog/progress-billing-schedule-of-values-for-contractors | same | same | Indexing requested | Submitted |
Notes:
- Checks: lint, tsc, build, seo:check (64 pages) green; pushed seo-daily:main (c1ef57f..9e70336). Live about 4 minutes later.
- Backlog rows used: work order examples (from the 11-20 data), contractor deposit, progress billing / schedule of values,
  roofing estimate. Product claims (deposit line on estimate-to-invoice conversion, progress invoice with % complete,
  deposit wording in settings, work order tasks) checked against components/help/helpContent.ts.
- Related lists updated (no visible text change, no date bump): work-order-template, how-to-write-a-construction-invoice,
  how-to-estimate-a-painting-job.
- Bing: form_input did not fill the URL box; typing into it worked (quota 100 -> 96). Google: 4 requests, no quota message.
- Pending-index: none. For the 2026-11-23 review: judge the 11-20 decisions (electrician invoice title, paperwork
  checklist, the two Discovered posts) and the 11-21 owner-session changes (308 apex redirect, generator titles).

### 2026-11-20 (published: 4 articles; first data review done)
Usage at start: 5-hour 0%, weekly 17% (information only).
| # | Slug | Target query | Intent | URL | Live (HTTP) | IndexNow | Google request | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | how-to-estimate-a-painting-job | how to estimate a painting job | how-to / trade | https://www.contractordocs.app/blog/how-to-estimate-a-painting-job | 200, in sitemap, lastmod 2026-11-20 | 60 URLs, HTTP 200 | Indexing requested | Submitted |
| 2 | how-to-set-your-contractor-labor-rate | how to set your contractor labor rate | how-to | https://www.contractordocs.app/blog/how-to-set-your-contractor-labor-rate | same | same | Indexing requested | Submitted |
| 3 | job-closeout-checklist-for-contractors | job closeout checklist for contractors | template | https://www.contractordocs.app/blog/job-closeout-checklist-for-contractors | same | same | Indexing requested | Submitted |
| 4 | time-and-materials-vs-fixed-price-contract | time and materials vs fixed price contract | comparison | https://www.contractordocs.app/blog/time-and-materials-vs-fixed-price-contract | same | same | Indexing requested | Submitted |
Notes:
- No log entries exist for 2026-11-18 and 2026-11-19. The 11-18 run left posts 1 and 2 written but uncommitted and
  unregistered in the worktree (files dated 11-18 19:10); nothing from 11-19. This run finished them (the labor rate post
  was 75 words short and missing a product link; its FAQ linked the T&M post, which is one reason #4 was chosen),
  registered, checked and published them. Cause of the two missed days unknown: check the timer's run history.
- Checks: lint, tsc, build, seo:check (60 pages) green; pushed seo-daily:main (0475e46..e9ae2a4). Vercel took about 4
  minutes; until then the new URLs answered 200 with the generic app shell (SPA fallback), so check the page title,
  not just the HTTP code.
- Data review: see metrics/2026-11-20.md and the Decisions log below. Edited: free-electrical-invoice-template (title,
  description, answer opening; updated 2026-11-20), contractor-paperwork-checklist (3 in-context links; updated
  2026-11-20), related lists of 5 older posts (no visible text change, no date bump). Second push, IndexNow and Google
  re-requests for the edited / unindexed URLs: see the follow-up line under this entry.
- Follow-up: data-review commit pushed (e9ae2a4..6ee1e16), live after ~1 minute, IndexNow 60 URLs HTTP 200. Google
  "Indexing requested" for free-electrical-invoice-template (indexed), best-invoicing-software-for-contractors and
  construction-time-sheet-tracking (both Discovered - not indexed), contractor-paperwork-checklist (indexed). 8 Google
  requests today, no quota message. Pending-index: none. One inspection hung on "Retrieving data" for ~50 s, then loaded.

### 2026-11-17 evening run (published: 4 articles)
Usage at start: 5-hour 7%, weekly 95% (information only, per the owner's order).
| # | Slug | Target query | Intent | URL | Live | IndexNow | Google | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | what-to-do-when-a-client-wont-pay-a-contractor | what to do when a client won't pay a contractor | how-to | https://www.contractordocs.app/blog/what-to-do-when-a-client-wont-pay-a-contractor | 200, in sitemap | 56 URLs, HTTP 200 | Indexing requested | Submitted |
| 2 | past-due-invoice-letter-templates-for-contractors | past due invoice letter template | template | https://www.contractordocs.app/blog/past-due-invoice-letter-templates-for-contractors | 200, in sitemap | same | Indexing requested | Submitted |
| 3 | how-to-follow-up-on-a-construction-estimate | how to follow up on a construction estimate | how-to | https://www.contractordocs.app/blog/how-to-follow-up-on-a-construction-estimate | 200, in sitemap | same | Indexing requested | Submitted |
| 4 | estimate-vs-invoice-difference | estimate vs invoice | question | https://www.contractordocs.app/blog/estimate-vs-invoice-difference | 200, in sitemap | same | Indexing requested | Submitted |
Notes: lint, tsc, build, seo:check all green (56 pages); pushed seo-daily:main (b02ec65..34f9cd7). Product claims used
(automatic reminders via Gmail: invoices due date +7/+14 days, estimates +3/+7 days; convert estimate to invoice/deposit)
come from components/help/helpContent.ts. Not done: adding the new posts to the `related` lists of older posts (do it at
the first data review). Backlog rows used: client won't pay, past-due letters, follow up on estimate, estimate vs invoice.

### 2026-11-17 owner's order: no usage stop line, the routine runs every day
The owner answered: the articles, pages and Google/Bing requests must keep happening whatever the weekly limit or the
percentage is. Step A of DAILY_PROCEDURE.md and the timer prompt were changed (no skip, no stop; percentages are only
logged). The 19:07 UTC run of 2026-11-17 is the first one under the new rule.

### 2026-11-17 (published by hand: 1 article; the rest paused by the usage rule, owner informed)
Owner asked why the timer was not posting. Cause: the 11-16 run (and the 11-17 19:07 run) stop at step A because weekly
usage is at 90% or more (94% now), a line this routine set on the brief's advice (the owner's own project rule in
NEXT_STEPS says "stop entirely at 95% weekly"). Published the one finished article now (cheap):
| # | Slug | Target query | Intent | URL | Live | IndexNow | Google | Bing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | how-to-write-a-construction-scope-of-work | how to write a scope of work (construction scope of work template) | how-to + template | https://www.contractordocs.app/blog/how-to-write-a-construction-scope-of-work | HTTP 200, in sitemap, lastmod 2026-11-17 | 52 URLs, HTTP 200 | Request indexing sent ("added to a priority crawl queue") | Submit URLs done (99 of 100 quota left) |
- Checks on the rebased tree (main was at 7d2e4e5): lint, `tsc -p .`, build, seo:check all green (52 pages); pushed
  `seo-daily:main` (7d2e4e5..3e61541, only blog + docs files).
- Heads-up: origin/main already contained the tutorial-video commits (up to 7d2e4e5 "NEXT_STEPS: the whole course is
  recorded..."), i.e. `my-branch` content reached main before this push. Not touched by this routine; the video session
  and the owner should confirm that was intended.

### 2026-11-17 indexing investigation (owner asked "why don't the pages get indexed"; look only, nothing changed)
- Technical side is clean: robots.txt allows everything public, pages return 200, `index, follow`, canonical = www URL,
  sitemap has 51 URLs and Google read it on Nov 16 (51 discovered); Bing read it Nov 14.
- Google: the `site:contractordocs.app` search lists about 40 of the 51 pages (all blog posts except
  construction-time-sheet-tracking and best-invoicing-software-for-contractors, most trade/compare pages, pricing,
  features, about, contact, terms, privacy, both generators). URL Inspection says "URL is on Google / Page is indexed"
  for /blog/work-order-template and /for/electricians. Performance (Nov 11-15): 84 impressions, 0 clicks, average position
  56, 14 pages with impressions (top: work-order-template 17, free-electrical-invoice-template 15, estimate-generator 13).
- BUT the Page indexing report says Indexed 0, Not indexed 29 = "Crawled - currently not indexed" 28 (first detected
  11/14; includes pages that URL Inspection calls indexed, so that report lags) and "Page with redirect" 1 = the home page.
- Home page problem: URL Inspection of https://www.contractordocs.app/ = "Page with redirect", last crawl Nov 13 21:48,
  Google-selected canonical = https://contractordocs.app/ (apex). Google also still shows an OLD apex page ("The Operating
  System for Modern Contractors", Nov 2025) and old subdomains policy./terms./images.contractordocs.app (all still answer
  200 on Vercel). Live now: apex answers 307 (temporary) to www, although vercel.json has a permanent (308) host redirect:
  the 307 most likely comes from the Vercel domain setting and wins. Suggested fix (owner's Vercel account, needs the
  owner's OK): make the apex -> www redirect 308 permanent, then request indexing of the www home; retire or redirect the
  old subdomains.
- Bing: `site:www.contractordocs.app` shows 1 result (the home page with an OLD description); Site Explorer "Indexed URLs"
  has no data yet; IndexNow was sent on Nov 14. Bing is slow for new domains; re-check at the first data review.
- Why rankings are low: new domain with no backlinks, average position 56. Next levers: links from the owner's own
  profiles (YouTube descriptions of the tutorial video, social profiles, directories) and more focused posts.
- The Nov 16 skip means no new posts yet. Weekly usage stays at 90% until 2026-11-19 17:00 UTC, so the Nov 17 and 18 runs
  will skip too; the first real run is expected on 2026-11-19 at 19:00.

### 2026-11-16 (skipped: usage (5h 4%, weekly 90%))
Timer run at ~19:10 UTC. The weekly limit (all models) was at 90% (resets 2026-11-19 17:00 UTC), the procedure's stop
line. Nothing written, built, pushed or pinged. Note for the next run: the dry-run article's registry `date`/`updated`
still say 2026-11-16; set them to the real publishing day before publishing it.

### 2026-11-15 setup (not published)
Setup session: created this folder, the timer `contractordocs-daily-seo` (next run 2026-11-16 ~19:07 UTC) and a dry-run
article. Nothing was pushed, no search engine was pinged. Branch `seo-daily` = origin/main (dcc1083) + 2 local commits.
| # | Slug | Target query | Intent | Status |
| --- | --- | --- | --- | --- |
| 1 | how-to-write-a-construction-scope-of-work | how to write a scope of work (construction scope of work template) | how-to + template | committed locally, NOT live |
- Checks run: `seo-blog-lint` for all posts and landing pages (pass; this post 2045 words, 14 H2, 13 internal links),
  a 2-file `tsc --strict` of the post and the registry (pass), no "Kelviq" / "merchant of record". NOT run:
  `npx tsc --noEmit -p .`, `npm run build`, `npm run seo:check` (the owner was recording a video: `record/run.mjs` and
  `chapter.mjs` node processes were running; heavy checks postponed). The first timer run must run all of step D.
- Heavy checks DONE later on 2026-11-15 (video recording had finished): `seo-blog-lint` all pass, `npx tsc --noEmit -p .`
  exit 0, `npm run build` exit 0, `npm run seo:check` passed (52 pages incl. the new post: 2924 rendered words,
  BlogPosting + BreadcrumbList + FAQPage + HowTo JSON-LD, sitemap lists it with lastmod 2026-11-16). Built HTML read once:
  4 tables, checklist renders, no stray markdown. Still nothing pushed. The first run only needs to re-run the checks
  after its own changes (the new posts, the date fix if the day differs).
- Registry entry already has `date`/`updated` = 2026-11-16 (the planned publishing day). If the first run happens on
  another day, change both dates to that day (the sitemap lastmod follows `updated`).
- First run: count this article as 1 of the 4 for 2026-11-16 (so write 3 new ones; re-read this one once with fresh eyes
  and in the built HTML, fix anything that reads like filler), then continue with steps D to G.
- Product facts used (verified in the repo 2026-11-15): estimate form has a Proposal section with a Scope tab (scope of
  work, inclusions, exclusions, assumptions, timeline), client sees it on the approval link and the signed estimate is
  locked, "Save as template" (Free keeps 1 template, Premium up to 20) per `components/help/helpContent.ts` (guide id
  `proposals`).
- Heads-up for the coordinator session: from the first run on, `origin/main` moves ahead of `my-branch` with SEO commits
  (content/blog/*, docs/work/seo-daily/*; NEXT_STEPS.md and app code are never touched by this routine). Before pushing
  `my-branch:main`, run `git fetch origin && git merge origin/main` on `my-branch` (the changes do not overlap), otherwise
  the push is rejected as non-fast-forward.

## Decisions log (data review decisions, newest first; later runs judge them against the next snapshot)
### 2026-11-24 (snapshot metrics/2026-11-24.md; Google 28 days 1,380 impr, 3 clicks, pos 38.6)
1. Topics now come from Keyword Planner volumes + Search Console (owner's order). Judge at the 11-27 review: are the 7
   new posts indexed, and do they get impressions for their target queries?
2. free-electrical-invoice-template: headings/description use "electrician invoice sample/example". Judge: position for
   the electrician cluster under 25, first clicks.
3. Next refresh candidates: how-to-calculate-job-profit-margin for "markup vs margin" (1K-10K) and "job margin" (54
   impr, pos 63); change-order-form-guide for "change order template" (1K-10K; page at pos 30.7).
### 2026-11-21 (owner session, outside the routine; commit c24f36a, live)
1. Apex contractordocs.app now redirects 308 (was 307) in Vercel → Domains. Next run: URL Inspection + Request indexing for
   https://www.contractordocs.app/ (Google had picked the apex as the home canonical; "Page with redirect"). The coordinator's
   Search Console tab did not respond, so no indexing request was sent today.
2. /estimate-generator: title "Free Estimate Generator & Estimate Maker | ContractorDocs", H1 "Free estimate generator for
   contractors", new description; /invoice-generator: "Free Invoice Generator for Contractors | ContractorDocs". The print button is
   gone (Preview + "Create it in ContractorDocs" hand-off into the app). Next run: request indexing for both. Judge at the next
   review: position and clicks for "estimate generator", "estimate generator free", "free estimate maker", "estimate maker".
3. Blog/landing text no longer says the generator saves a free PDF (electrician/plumbing invoice posts, handyman page): the PDF
   now needs a free account. Keep new posts consistent with that.
### 2026-11-20 (snapshot metrics/2026-11-20.md; Google 877 impr, 2 clicks, pos 37.7)
1. free-electrical-invoice-template: 64 impr, 0% CTR, searchers type "electrician invoice template" (pos 19.5-27.5).
   Title/H1, description and answer opening now say "electrician invoice template". Judge on 2026-11-23: position and
   CTR for the electrician wording.
2. contractor-paperwork-checklist (pos 9.1): added links to closeout checklist, time sheets, invoicing software. Judge:
   holds top 10.
3. best-invoicing-software-for-contractors and construction-time-sheet-tracking: "Discovered - currently not indexed"
   8 days after publishing. New internal links from indexed posts + indexing requested again. Judge: indexed?
4. 2026-11-17 posts linked from older posts' related lists (owed since 11-17).
5. /estimate-generator (369 impr, pos 33) left alone: position, not snippet, is the issue; app page, not blog.
6. New backlog rows from queries: work order examples, e-signature legality question, job margin.
