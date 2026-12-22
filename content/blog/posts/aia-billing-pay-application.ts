import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'aia-billing-pay-application',
  answer:
    'AIA billing is a way to bill construction work by percent complete, using a standard two-part pay application: the G702 summary page and the G703 continuation sheet that lists every line of the job. You fill in the G703 first, line by line, then carry its totals to the G702, subtract retainage and earlier payments, and get the amount due this month.',
  takeaways: [
    'Fill in the G703 (line items) first; the G702 (summary) only collects its totals.',
    'Current payment due = total earned less retainage, minus what was certified before.',
    'Approved change orders get their own lines; unapproved ones do not belong on the application.',
    'The official AIA forms are sold by the American Institute of Architects. Use them when your contract asks for them.',
    'If your contract does not require AIA forms, a clear progress invoice with the same math does the job.',
  ],
  howTo: {
    name: 'How to fill out an AIA-style pay application',
    totalTime: 'PT1H',
    steps: [
      { name: 'Set up the schedule of values', text: 'List the parts of the job with a scheduled value for each, adding up exactly to the contract sum.' },
      { name: 'Enter work from previous applications', text: 'Copy the completed amounts from the last approved application into the previous column.' },
      { name: 'Enter work completed this period', text: 'Record the value of the work done since the last application, line by line, plus materials stored if the contract allows it.' },
      { name: 'Carry the totals to the summary page', text: 'Enter the contract sum to date and total completed and stored, then subtract retainage and previous payments.' },
      { name: 'Sign, attach the backup and submit on time', text: 'Sign the certification, attach lien waivers, change orders and photos, and send it by the contract’s billing date.' },
    ],
  },
  body: `You win your first job under a bigger general contractor, and the contract says: "Submit applications for payment on AIA G702 and G703 by the 25th." If you have only ever sent normal invoices, it looks like a different language. It is mostly one table and nine lines of arithmetic.

This guide explains what the two pages are, how the numbers flow, and works through one application with a change order, stored materials and retainage. All amounts are examples. Payment terms, retainage limits and lien rights differ by state and by contract, and this is not legal advice. AIA, G702 and G703 belong to the American Institute of Architects; ContractorDocs is not affiliated with it.

## What is AIA billing in construction?

AIA billing means progress billing on the forms published by the American Institute of Architects. The forms became common because owners, architects, lenders and general contractors all know where to look on the page.

| Part | What it is | Who mostly reads it |
| --- | --- | --- |
| G702, Application and Certificate for Payment | A one-page summary: contract sum, change orders, total completed, retainage, amount due, signatures | Owner, lender, architect |
| G703, Continuation Sheet | A table with one row for each part of the job | Whoever checks your percentages |

People also say "pay application", "pay app" or "application for payment". A pay application is the general name for the monthly request. The AIA version is the best-known format, but many general contractors have their own form or an online portal with the same columns.

## Do small contractors need AIA billing?

Only when someone asks for it. Typical cases:

- You are a subcontractor on a commercial, school or public job.
- A bank is lending the money and releases it in draws.
- An architect runs the job and certifies the payments.

For a kitchen, a deck or a service call it is more paper than the client needs. A normal [progress billing invoice](/blog/progress-billing-schedule-of-values-for-contractors) gives a homeowner the same information in a form they can read.

## What are the columns on the G703?

| Column | Meaning | How you get it |
| --- | --- | --- |
| A | Item number | Your numbering |
| B | Description of work | Same words as the contract or estimate |
| C | Scheduled value | From the schedule of values |
| D | Work completed, previous applications | From the last approved application |
| E | Work completed, this period | What you did since then |
| F | Materials presently stored | Delivered but not installed, if allowed |
| G | Total completed and stored to date, and its percent | D + E + F, then G divided by C |
| H | Balance to finish | C minus G |
| I | Retainage | If it is tracked by line |

Column C is the base for everything. If the scheduled values do not add up to the contract sum, every number after it is wrong.

## Example: a filled-in G703

An example electrical subcontract of 48,000, with one approved change order of 2,000. This is application number 2.

| Item | Work | C: Value | D: Previous | E: This period | F: Stored | G: Total | % | H: Balance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Mobilization | 2,000 | 2,000 | 0 | 0 | 2,000 | 100% | 0 |
| 2 | Rough-in | 22,000 | 8,800 | 8,800 | 0 | 17,600 | 80% | 4,400 |
| 3 | Fixtures and gear | 14,000 | 0 | 0 | 5,000 | 5,000 | 36% | 9,000 |
| 4 | Trim-out | 8,000 | 0 | 0 | 0 | 0 | 0% | 8,000 |
| 5 | Closeout | 2,000 | 0 | 0 | 0 | 0 | 0% | 2,000 |
| 6 | Change order 1: added circuits | 2,000 | 0 | 2,000 | 0 | 2,000 | 100% | 0 |
| | **Total** | **50,000** | **10,800** | **10,800** | **5,000** | **26,600** | **53%** | **23,400** |

Two quick checks before you go on. Across: 10,800 + 10,800 + 5,000 = 26,600. Down: 26,600 completed plus 23,400 to finish = 50,000. If either one fails, fix it now. A sheet that does not add up is an easy reason to send the whole application back.

## How do you fill out the G702?

Take the totals from the example and walk down the nine lines. Retainage here is 10%, as an example.

| Line | What it says | Example |
| --- | --- | --- |
| 1 | Original contract sum | 48,000 |
| 2 | Net change by change orders | 2,000 |
| 3 | Contract sum to date (1 + 2) | 50,000 |
| 4 | Total completed and stored to date (G703 column G) | 26,600 |
| 5 | Retainage (10% of 26,600) | 2,660 |
| 6 | Total earned less retainage (4 minus 5) | 23,940 |
| 7 | Less previous certificates for payment | 9,720 |
| 8 | **Current payment due (6 minus 7)** | **14,220** |
| 9 | Balance to finish, including retainage (3 minus 6) | 26,060 |

Where does 9,720 come from? Application 1 billed 10,800 and held 10%, so 9,720 was certified. Line 9 has its own check: 23,400 of work left plus 2,660 of retainage held is 26,060.

Some contracts hold a different percentage on stored materials, which is why the form splits retainage into two parts. How much can be held, and when it must be released, depends on the contract and often on state law. [Retainage in construction](/blog/retainage-in-construction) covers that side.

## Can you bill for stored materials?

Often, but not by default. Check the contract first. When it is allowed, you will normally be asked for proof: the supplier invoice, photos, where the material is kept and sometimes insurance or a bill of sale. Move the amount out of column F and into D or E once the material is installed, or you will count it twice.

## What do you send with a pay application?

- [ ] Summary page signed, and notarized if the contract asks for it
- [ ] Continuation sheet that adds up across and down
- [ ] Copies of approved change orders billed this period
- [ ] Lien waivers for this payment and from your own subs and suppliers
- [ ] Supplier invoices and photos for stored materials
- [ ] Progress photos or daily reports that support the percentages
- [ ] Certified payroll or insurance certificates, if the contract requires them
- [ ] Sent before the cut-off date, to the person named in the contract

Read a lien waiver before you sign it. A conditional waiver takes effect when you are paid; an unconditional one can give up rights as soon as you sign. The four types are in [lien waivers explained](/blog/lien-waivers-explained).

## Why do pay applications get rejected?

1. **The totals do not match.** The summary says one thing and the continuation sheet says another.
2. **An unsigned change order is on it.** Bill it after approval, not before. Get the [change order](/blog/change-order-form-guide) signed first.
3. **The percentages look too high.** If the reviewer walks the floor and sees half the rough-in, 80% will not pass.
4. **Previous amounts were edited.** Column D must match the last approved application, even if you now think it was wrong. Correct it in the current period.
5. **Backup is missing.** One absent lien waiver can hold the whole payment.
6. **It arrived late.** Miss the cut-off and you may wait another month.

Before the first real submission, send a draft of your schedule of values and ask the reviewer if they are happy with the breakdown. It is a short email, and it can save you a month.

## AIA billing vs a normal invoice

| | AIA-style pay application | Progress invoice | Simple invoice |
| --- | --- | --- | --- |
| Best for | Commercial, public and lender-funded jobs | Remodels and longer residential jobs | Small jobs, service calls |
| Shows every line of the contract | Yes | Yes | No |
| Retainage | Built in | Add if the contract has it | Rare |
| Certified by an architect | Often | No | No |
| Form | Official AIA form or the GC’s own | Your own layout | Your own layout |

## Where ContractorDocs fits

ContractorDocs does not produce the official G702 and G703 forms. If your contract names them, buy them from AIA or use the portal your general contractor gives you. What ContractorDocs does is progress billing for the jobs where the form is up to you: you switch an invoice to progress billing, bill each line by percent complete, and what you billed before is subtracted for you. Change orders are approved with a signature on the client's phone, and daily reports and photos stay on the same job, ready when someone questions a percentage. You can see it on the [features page](/features#documents), and the [Free plan](/pricing) lets you try it on a real job.

## What this guide does not cover

It does not cover certified payroll, bonded public work procedures, or the exact edition of the form in your contract. AIA revises its documents, so read the instructions that come with the version you buy, and ask a construction attorney about payment clauses you do not understand.`,
  faq: [
    {
      q: 'What is the difference between G702 and G703?',
      a: 'The G702 is the one-page summary with the contract sum, retainage and amount due. The G703 is the detailed table behind it, with one row for each part of the job. The G703 totals feed the G702.',
    },
    {
      q: 'Are AIA billing forms free?',
      a: 'No. The official documents are sold by the American Institute of Architects. If your contract does not name them, you can use a progress invoice or your general contractor’s own form with the same math.',
    },
    {
      q: 'What is a pay application in construction?',
      a: 'It is a request for a progress payment. It shows the value of the work completed to date, the retainage held, what was paid before and the amount due now, with documents that support it.',
    },
    {
      q: 'Is AIA billing the same as progress billing?',
      a: 'AIA billing is one form of progress billing. Both bill by percent complete against a [schedule of values](/blog/progress-billing-schedule-of-values-for-contractors); AIA billing uses the AIA’s forms and usually a certification step.',
    },
    {
      q: 'How is retainage calculated on a pay application?',
      a: 'Multiply the total completed and stored to date by the retainage percentage in your contract. In the example, 10% of 26,600 is 2,660. Calculate it on the total to date, not only on this month.',
    },
  ],
  cta: {
    heading: 'Bill by percent complete without the spreadsheet',
    text: 'Turn an approved estimate into progress invoices that subtract what you already billed. Free plan, no credit card.',
    href: '/auth/signup',
    label: 'Try progress billing free',
  },
};

export default post;
