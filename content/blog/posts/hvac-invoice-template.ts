import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'hvac-invoice-template',
  answer:
    'An HVAC invoice template needs your business and license details, the client and service address, the equipment worked on (brand, model, serial), what you found and what you did, the diagnostic or trip fee, labor, parts, refrigerant type and amount, tax, payments, the balance due and how to pay. Copy the template below, or build one free in the ContractorDocs invoice generator.',
  takeaways: [
    'Keep the diagnostic or trip fee, labor and parts on separate lines so the customer sees what each part of the bill is for.',
    'Record brand, model and serial number for every unit you touch: warranty claims and the next service call depend on it.',
    'Write the refrigerant type and the amount added, and say whether you found a leak.',
    'Bill maintenance agreements on a repeating invoice so they never slip through on a busy week.',
  ],
  body: `HVAC invoices get questioned for one reason: the customer can't see why a 40-minute visit cost what it did. A good HVAC invoice answers that before the phone rings. It names the unit, says what was wrong, splits the diagnostic fee from the repair, and lists the part and the refrigerant you used.

Below is a copyable HVAC invoice template, two filled-in examples (a no-cool service call and a system replacement), and a checklist to run before you send it. If you want the totals calculated for you, the free [invoice generator](/invoice-generator) does that in the browser with no sign-up.

## What should an HVAC invoice include?

| Field | What to write |
| --- | --- |
| Business details | Company name, phone, email, address and your license number where your state requires it |
| Invoice number and date | A new number in sequence, e.g. INV-4102 |
| Customer and service address | Who pays and where the equipment is (unit number, building, rooftop) |
| Equipment | Type, brand, model and serial number of each unit worked on |
| Complaint | What the customer reported: "no cooling upstairs" |
| Findings | What you found: "failed run capacitor on condenser, low charge" |
| Work performed | What you did, in plain words |
| Diagnostic or trip fee | A separate line, and whether it is credited toward the repair |
| Labor | Hours and rate, or the flat-rate task price |
| Parts | Item, size or rating, quantity and price |
| Refrigerant | Type and amount added, and whether a leak was found |
| Tax | As your state applies it to parts and labor |
| Payments and balance | Deposit or on-site payment, and the balance due |
| Due date and how to pay | A calendar date and a pay link or payment instructions |
| Warranty | Your labor warranty, separate from the manufacturer's parts warranty |

Three of those fields matter more in HVAC than in most trades. **Equipment details** let you, the homeowner and the manufacturer match the visit to the right unit years later. **Findings** are your proof that the repair was needed. **Refrigerant** is what a customer, a landlord or the next technician will ask about first if the system loses cooling again.

## HVAC invoice template (copy and fill in)

Copy this layout into your own document, or type the same lines into an invoice tool.

| Section | Fill in |
| --- | --- |
| From | [Company name], [phone], [email], [address], License # [number] |
| Bill to | [Customer name], [billing address] |
| Service address | [Address, unit, equipment location] |
| Invoice | INV-[number], dated [date], due [date] |
| Equipment | [Condenser / furnace / air handler / heat pump], [brand], model [model], serial [serial] |
| Complaint | [What the customer reported] |
| Findings | [What you measured and found] |
| Work performed | [What you did] |
| Line items | Diagnostic fee, labor, parts, refrigerant (type and amount), disposal, permit |
| Totals | Subtotal, tax, total, payments received, balance due |
| Payment | [Pay link or instructions], terms: [due on receipt / net 15] |
| Warranty | Labor: [period]. Parts: manufacturer warranty, registration [done / customer to register] |
| Notes | [Recommendations, filter size, next maintenance date] |

## Example 1: a no-cooling service call

A hypothetical summer call. The numbers are round examples, not market rates.

| Line | Qty | Rate | Total |
| --- | --- | --- | --- |
| Diagnostic visit (credited toward repair if approved) | 1 | $99 | $99 |
| Replace run capacitor, 45/5 MFD 440V | 1 | $165 | $165 |
| Refrigerant R-410A added, leak search not approved by customer | 2 lb | $85 | $170 |
| Diagnostic credit | 1 | -$99 | -$99 |
| **Total** | | | **$335** |

Below the lines, the invoice reads: "Condenser Brand X model AC-36, serial noted. Customer reported warm air upstairs. Capacitor measured well below rating; system low on charge. Replaced capacitor, added 2 lb R-410A, system cooling at time of departure. A leak search was offered and declined; low charge may return." That last sentence protects you when the customer calls in two weeks.

## Example 2: a system replacement

Replacements are usually sold as one price from an estimate. These are hypothetical example figures.

| Line | Amount |
| --- | --- |
| 3-ton heat pump system replacement per estimate EST-2207 (Better option): condenser, matching air handler, line set flush, pressure test, charge, thermostat | $11,800 |
| Remove and recycle old condenser and coil | included |
| Permit fee at cost (permit #M-26-1184) | $160 |
| **Total** | **$11,960** |
| Deposit paid at signing | -$3,500 |
| **Balance due on completion** | **$8,460** |

The invoice lists the new equipment's model and serial numbers and says who registers it for the manufacturer's warranty. If the job used [good, better, best options](/blog/good-better-best-pricing-for-contractors), the invoice should name the option the customer actually signed.

## Flat rate or hourly: how should the invoice show labor?

| Pricing | Works well for | How it looks on the invoice |
| --- | --- | --- |
| Flat rate per task | Capacitors, motors, igniters, tune-ups | One line per task, part named |
| Hourly (time and materials) | Long diagnostics, duct changes, older systems | Hours, rate and each part |
| Fixed contract | Replacements, new construction | Contract value, deposit, change orders, balance |
| Maintenance agreement | Seasonal tune-ups | The agreement price on a repeating invoice |

Whatever method you use, the invoice should match what the customer agreed to. If they approved extra work on site, a quick signed [change order](/blog/change-order-form-guide) keeps the invoice from becoming an argument. For hourly work, our guide on [time and materials vs fixed price](/blog/time-and-materials-vs-fixed-price-contract) explains when each one fits.

## How do you invoice HVAC maintenance agreements?

Maintenance agreements are recurring revenue, and they are also the invoices most likely to be forgotten in July. Bill them on a schedule: monthly, quarterly or once a year, depending on the agreement. Each visit should also have a short record of what was checked (filter size, readings, condensate drain, notes) so you can show the customer what they got when the agreement renews.

An example line: "Annual maintenance agreement, 2 visits (spring cooling, fall heating), 1 system: $210." The visit record sits on a work order, not the invoice.

## HVAC invoice checklist before you send

- [ ] License number on the invoice where your state requires it
- [ ] Service address and equipment location
- [ ] Brand, model and serial number of each unit worked on
- [ ] Complaint, findings and work performed in plain words
- [ ] Diagnostic or trip fee on its own line, with any credit shown
- [ ] Refrigerant type and amount, and whether a leak search was done or declined
- [ ] Tax applied the way your state requires
- [ ] Deposit and on-site payments subtracted
- [ ] A calendar due date and a way to pay
- [ ] Labor warranty and manufacturer warranty stated separately

## Common HVAC invoice mistakes

- **"Service call: $335."** One line with no detail invites a dispute. Split diagnostic, parts, refrigerant and labor.
- **No serial number.** Without it, a warranty claim or a repeat visit starts with a trip to the attic.
- **Not writing down a declined recommendation.** If the customer said no to a leak search or a new contactor, say so on the invoice.
- **Waiting to invoice.** Service work is easiest to collect before you leave the driveway.
- **Mixing warranties.** "1 year warranty" is unclear. Say what you cover (labor) and what the manufacturer covers (parts, compressor).

## Making HVAC invoices in ContractorDocs

The free [invoice generator](/invoice-generator) is enough for a one-off invoice. ContractorDocs (free plan to start) adds what an HVAC shop uses every day:

- **Price book:** save flat-rate tasks and parts (capacitors, motors, tune-ups, system kits) and pick them onto an invoice from your phone.
- **Equipment on the invoice:** record model and serial numbers and the refrigerant added; the warranty letter keeps your labor warranty separate from the manufacturer's.
- **Repeat this invoice:** maintenance agreements are billed on a schedule, and reminders chase unpaid invoices from your own Gmail and stop once the invoice is paid.
- **Pay now link:** add your own payment link once; customers get a Pay now button and a Scan to pay code on the PDF, and Mark as paid creates the receipt.

See how it works for HVAC on our [page for HVAC contractors](/for/hvac), or draft an invoice from a sentence with the [AI invoice generator](/ai-invoice-generator).

## What this template does not cover

It does not tell you what to charge: rates depend on your market, your costs and your labor rate. It also does not cover tax rules, which vary by state, or refrigerant handling rules; check with your state and your licensing body.`,
  faq: [
    {
      q: 'What should be on an HVAC invoice?',
      a: 'Your business and license details, the customer and service address, the equipment (brand, model, serial), the complaint, findings and work performed, the diagnostic fee, labor, parts, refrigerant type and amount, tax, payments, the balance due, a due date and how to pay.',
    },
    {
      q: 'Should the diagnostic fee be on a separate line?',
      a: 'Yes. Show it on its own line and, if your policy credits it toward an approved repair, show the credit as a separate negative line. The customer then sees both the fee and the credit.',
    },
    {
      q: 'Do I need to list refrigerant on an HVAC invoice?',
      a: 'It is good practice to write the refrigerant type and the amount added, and whether a leak was found or a leak search was declined. It answers the first question the customer or the next technician will ask. Rules on refrigerant handling vary; check what applies to you.',
    },
    {
      q: 'How do I bill an HVAC maintenance agreement?',
      a: 'Use a repeating invoice for the agreement price (monthly, quarterly or yearly) and keep the visit details on a work order. In ContractorDocs, Repeat this invoice handles the schedule and automatic reminders follow up if it is not paid.',
    },
    {
      q: 'Can I make an HVAC invoice for free?',
      a: 'Yes. The ContractorDocs [invoice generator](/invoice-generator) is free with no sign-up: add your lines, tax and payments and preview the invoice. Create it on the Free plan to download the PDF. See [pricing](/pricing) for what the paid plans add.',
    },
  ],
  cta: {
    heading: 'Make your HVAC invoice now',
    text: 'Diagnostic fee, parts, refrigerant and labor on separate lines, totals and tax calculated as you type. Free, no sign-up to preview.',
    href: '/invoice-generator',
    label: 'Open the invoice generator',
  },
};

export default post;
