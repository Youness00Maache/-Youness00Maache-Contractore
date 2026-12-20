import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'electrical-estimate-template',
  answer:
    'An electrical estimate template is a fill-in layout for pricing electrical work: your license and business details, the customer and site, the scope as work items, materials, labor hours, permit and inspection, exclusions, total, payment terms and a signature line. Below is a copyable template with a filled-in panel upgrade example.',
  takeaways: [
    'Write the scope as work items the customer can check, not a single line that says "electrical work".',
    'Price labor from hours per task at your own rate; materials come from a takeoff, not a guess.',
    'Permit, inspection and utility coordination get their own lines so nobody is surprised.',
    'Exclusions (patching, painting, utility fees, hidden conditions) protect you more than any fine print.',
    'Save repeat jobs such as panel swaps and EV circuits once, then reuse them on every estimate.',
  ],
  howTo: {
    name: 'How to fill in an electrical estimate template',
    totalTime: 'PT45M',
    steps: [
      { name: 'Fill in the header', text: 'Add your business name, license number, contact details, the customer, the job address, an estimate number and a valid-until date.' },
      { name: 'Write the scope as work items', text: 'List each task the customer is paying for, with amperage, circuit count and locations, so they can check it line by line.' },
      { name: 'Take off the materials', text: 'Count devices, breakers, boxes and wire runs from the walk-through and price them from your supplier.' },
      { name: 'Price labor by task', text: 'Estimate hours for each task from your own past jobs and multiply by your labor rate.' },
      { name: 'Add permit, exclusions and terms', text: 'Add permit and inspection lines, list what is not included, and state the deposit, payment terms and signature line.' },
    ],
  },
  body: `A customer asks for a price on a panel upgrade and an EV charger circuit. One electrician sends a text with a number. Another sends a one-page estimate that lists the new panel size, the circuits moved, the permit, the inspection and what is not included. The second one is easier to say yes to, and it is the one that holds up when the drywall behind the panel turns out to be rotten.

This page gives you a copyable electrical estimate template, a filled-in example whose numbers add up, and the lines electricians most often forget. All prices below are examples only. Material prices change often and labor rates differ by area, so use your own numbers. Licensing, permit and code requirements are set by your state and local authority; this is general information, not legal or code advice.

## What should an electrical estimate include?

| Section | What goes in it | Why it matters |
| --- | --- | --- |
| Header | Business name, license number, phone, email, logo | Some states require the license number on bids and contracts |
| Customer and site | Name, job address, contact, estimate number, date, valid until | Prices change; the valid-until date protects you |
| Scope | Work items with amperage, circuit count, locations | The customer can check exactly what they are buying |
| Materials | Panel, breakers, wire, devices, boxes, conduit, fittings | Comes from your takeoff, not memory |
| Labor | Hours per task times your rate | Labor is usually the biggest variable |
| Permit and inspection | Permit fee, inspection visits, utility coordination | Separate lines avoid "I thought that was included" |
| Exclusions | Patching, painting, utility fees, trenching, hidden conditions | Sets the limits of the job |
| Totals and terms | Subtotal, tax if it applies, total, deposit, payment terms | Tells the customer what to pay and when |
| Approval | Signature, printed name, date | Turns the estimate into an agreement |

If you already use our [construction estimate guide](/blog/construction-estimate-template), this is the same structure with the electrical details filled in.

## Electrical estimate template (copy and fill in)

Copy this into your own document or estimating tool and replace the brackets.

**Estimate** [number] | Date: [date] | Valid until: [date, for example 30 days]

**From:** [Business name], License no. [number], [phone], [email]

**For:** [Customer name], [job address], [phone or email]

**Scope of work:**
1. [Task 1, for example: Remove existing 100 A panel]
2. [Task 2, for example: Install new 200 A main breaker panel, same location]
3. [Task 3, for example: Transfer and label existing circuits]
4. [Task 4]

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| [Material or labor line] | [ ] | [each, ft, hr] | [ ] | [ ] |
| Permit and inspection | 1 | lot | [ ] | [ ] |

**Subtotal:** [ ] | **Tax:** [if it applies in your state] | **Total:** [ ]

**Not included:** [drywall patching, painting, utility company fees, trenching, correcting existing code violations not listed above, work behind walls not visible at the walk-through]

**Payment terms:** [deposit amount] on approval, balance on completion and passed inspection. [Accepted payment methods.]

**Approval:** I accept this estimate and authorize the work described. Signature ________ Name ________ Date ________

## Example: panel upgrade with an EV charger circuit

Example only, with made-up but consistent numbers, for a single-family home. Your materials, hours and rate will differ.

**Scope:** remove the existing 100 A panel; install a new 200 A main breaker panel in the same location; transfer and label 22 existing circuits; add a 50 A, 240 V circuit to the garage for a customer-supplied EV charger (about 40 feet of run); coordinate disconnect and reconnect with the utility; permit and inspection.

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| 200 A panel with main breaker | 1 | each | 420 | 420 |
| Breakers, assorted (incl. 50 A two-pole) | 1 | lot | 310 | 310 |
| Wire, connectors, fittings, labels | 1 | lot | 180 | 180 |
| EV circuit wire and conduit | 45 | ft | 6 | 270 |
| Panel swap and circuit transfer labor | 10 | hr | 95 | 950 |
| EV circuit labor | 4 | hr | 95 | 380 |
| Permit and inspection | 1 | lot | 250 | 250 |
| **Total** | | | | **2,760** |

Check the math: 420 + 310 + 180 + 270 = 1,180 in materials; 14 hours at 95 = 1,330 in labor; plus 250 permit = 2,760. If sales tax applies to materials in your state, it goes on top; some states tax electrical work differently, so ask your state tax office.

**Not included in the example:** the EV charger itself, patching drywall around the panel, any meter base replacement the utility requires, and repairs to existing wiring found to be damaged.

**Terms in the example:** 900 deposit on approval, balance of 1,860 on completion and passed inspection.

Where did the hours come from? From the electrician's own past panel swaps, not from a chart. If you do not track hours per task yet, start now; [construction time sheet tracking](/blog/construction-time-sheet-tracking) shows a simple way. And if you are not sure your hourly rate covers your overhead, work through [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate) before you send the next estimate.

## How do you price electrical work on an estimate?

There are three common ways, and most small shops mix them:

1. **Time and materials per task.** Hours times rate plus materials at cost and markup, as in the example. Clear for the customer and easy to check against your records.
2. **Flat price per unit of work.** "Recessed light, per can" or "add a circuit, up to 50 feet." Fast to quote once you know your averages; risky if a job is unusual.
3. **Package price.** "200 A panel upgrade, standard install" as one figure with a clear scope and exclusions. Good for repeat work, as long as the exclusions are specific.

Whichever you use, check the total against what you know: if a panel swap usually takes you a day and the estimate shows three hours, something is missing. For bigger jobs, offering a basic and an upgraded option (for example with and without a whole-home surge protector) often closes faster than one price; see [good, better, best pricing](/blog/good-better-best-pricing-for-contractors).

## What do electricians most often leave off an estimate?

- [ ] Permit fee and the time to pull it and meet the inspector
- [ ] Utility coordination for disconnect and reconnect
- [ ] Trips to the supply house for a special-order part
- [ ] Fishing wire through finished walls, attics or crawl spaces
- [ ] Surface conduit where walls cannot be opened
- [ ] Grounding and bonding corrections found during the work
- [ ] Labeling the panel directory
- [ ] Cleanup and haul-away of the old panel and debris
- [ ] A valid-until date, so last year's copper price does not bind you
- [ ] A line for hidden conditions, handled by change order

The last one matters most. When you open a wall and find damaged wiring, stop and write a change order before you fix it; see the [change order form guide](/blog/change-order-form-guide). The customer approves the extra cost first, and the job record stays clean.

## Electrical estimate vs invoice: which comes first?

The estimate comes first and describes work that has not been done yet; the customer approves it. The invoice comes after the work and asks for payment for what was done, including any approved change orders. They should use the same line items so the customer can compare them. When the job is finished, the [free electrical invoice template](/blog/free-electrical-invoice-template) shows the invoice side with the same layout.

## Make and send electrical estimates in ContractorDocs

In ContractorDocs you keep repeat work such as "200 A panel swap", "EV charger circuit, 50 A" or "recessed light, per can" in the price book with your cost and markup, and kits bundle the breaker, wire, box and labor into one line. Build the estimate from those lines, put your logo, license number and terms on it, and send an approval link the customer signs on their phone without making an account. Signed estimates lock, and **Convert to invoice** turns an approved estimate into an invoice in one click. You can also describe the job to the AI assistant and get a draft built from your price book to review. See how it works for [electricians](/for/electricians), or start with the free [estimate generator](/estimate-generator).

## What this template does not cover

Large commercial bids with plan sets, bonding and bid forms need a full takeoff and the owner's bid documents. Load calculations, service sizing and code compliance are engineering and code questions for the licensed electrician and the local inspector; an estimate template does not replace them.`,
  faq: [
    {
      q: 'What should be on an electrical estimate?',
      a: 'Your business name and license number, the customer and job address, the scope as work items, materials, labor, permit and inspection, exclusions, the total, payment terms, a valid-until date and a signature line.',
    },
    {
      q: 'How do electricians calculate labor on an estimate?',
      a: 'Estimate the hours for each task from your own past jobs and multiply by your labor rate. Make sure the rate covers overhead and profit; see [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate).',
    },
    {
      q: 'How long should an electrical estimate be valid?',
      a: 'Many contractors use 15 to 30 days because wire and equipment prices move. Write the valid-until date on the estimate so an old price does not bind you.',
    },
    {
      q: 'Should the permit fee be on the electrical estimate?',
      a: 'Yes, as its own line, together with the inspection visits. Customers are less likely to question it when they see it up front.',
    },
    {
      q: 'Is there a free electrical estimate template?',
      a: 'Yes: copy the template on this page, or build the same estimate in the free [estimate generator](/estimate-generator) and send it for an e-signature.',
    },
  ],
  cta: {
    heading: 'Send your next electrical estimate for signature',
    text: 'Build it from your price book, add your license number and terms, and let the customer approve it on their phone. Free plan, no credit card.',
    href: '/estimate-generator',
    label: 'Make an electrical estimate',
  },
};

export default post;
