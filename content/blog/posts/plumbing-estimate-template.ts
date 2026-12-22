import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'plumbing-estimate-template',
  answer:
    'A plumbing estimate template is a fill-in layout for pricing plumbing work: your license and contact details, the customer and address, the scope by fixture or line, materials, labor hours, permit, access and wall repair, exclusions, total and a signature line. Copy the template below, then compare it with the two filled-in examples.',
  takeaways: [
    'List the work by fixture and location, so the customer can count what they are paying for.',
    'Say who opens the walls and who closes them. Left unsaid, it easily becomes an argument at the end.',
    'Give the trip or diagnosis charge its own line and say whether it is credited when the work goes ahead.',
    'Price customer-supplied fixtures as labor only, and write down who covers a faulty part.',
    'Put pipe you cannot see under hidden conditions, and handle it with a signed change order.',
  ],
  howTo: {
    name: 'How to fill in a plumbing estimate template',
    totalTime: 'PT30M',
    steps: [
      { name: 'Record the site facts', text: 'Note the pipe material, water pressure, shut-off condition, access and fixture count while you are at the property.' },
      { name: 'Write the scope by fixture', text: 'List each fixture or pipe run, where it is, what is removed and what is installed.' },
      { name: 'Price materials', text: 'Price pipe, fittings, valves and fixtures from your current supplier prices, with your markup.' },
      { name: 'Price labor by task', text: 'Estimate the hours for access, piping, connections and testing separately, then multiply by your labor rate.' },
      { name: 'Add permit, exclusions and terms', text: 'Add the permit line, state who repairs walls, list exclusions, and finish with the deposit, valid-until date and signature line.' },
    ],
  },
  body: `Two plumbers look at the same house with failing galvanized pipe. One leaves a card with a number on the back. The other sends a page that lists 14 connections, the pipe material, how many wall openings to expect, who patches them and what the permit costs. The second price may well be higher, and it is still the easier one to approve, because the customer can see what it buys.

Below you will find a plumbing estimate template to copy, two filled-in examples (a repipe and a small service job) and the lines that most often go missing. Every price here is an example, not a market rate. Use your own supplier prices and labor rate. License, permit and code rules are set by your state and city, so treat this as general information.

## What should a plumbing estimate include?

| Section | What to write | What goes wrong without it |
| --- | --- | --- |
| Header | Business name, license number, phone, email | The customer cannot check who you are |
| Customer and site | Name, service address, estimate number, date, valid until | An old price gets accepted months later |
| Scope by fixture | Each fixture or run, location, what is removed and installed | "I thought the hall bath was included" |
| Materials | Pipe type and size, valves, fixtures with model numbers | Arguments about brand and quality |
| Labor | Hours by task at your rate, or a flat price per task | You cannot tell later where the job lost money |
| Trip or diagnosis | The charge, and whether it is credited | A surprise on the first invoice |
| Permit and inspection | Fee and visits on their own line | You absorb the cost |
| Access and repair | Who opens walls, who closes and paints them | A half-finished wall and an unhappy customer |
| Exclusions | Hidden pipe, code corrections, finishes | Free extra work |
| Terms and approval | Deposit, balance, signature and date | No agreement to point to |

## Plumbing estimate template to copy

Replace the brackets with your own details.

**Estimate no.** [number] | **Date:** [date] | **Valid until:** [date]

**From:** [Business name], license [number], [phone], [email]

**For:** [Customer], [service address], [phone or email]

**Problem or request:** [one sentence in the customer's words]

**Scope of work:**
1. [Shut off and drain, protect floors and work area]
2. [Remove: fixture or pipe, location]
3. [Install: fixture or pipe, material, size, location, model number]
4. [Test: pressure or leak test, run all fixtures]
5. [Clean up and haul away]

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| Trip and diagnosis | 1 | ea | [ ] | [ ] |
| [Pipe, fittings, valves] | [ ] | [ft, ea, lot] | [ ] | [ ] |
| [Fixture, brand and model] | [ ] | ea | [ ] | [ ] |
| [Labor by task] | [ ] | hr | [ ] | [ ] |
| Permit and inspection | 1 | lot | [ ] | [ ] |

**Subtotal:** [ ] | **Tax:** [if it applies in your state] | **Total:** [ ]

**Walls and finishes:** [Contractor / customer] opens access. [Contractor / customer] patches and paints.

**Not included:** [pipe behind walls not named above, corrections an inspector requires on existing work, drain or sewer lines, tile, paint]

**Terms:** [deposit] on approval, balance on completion. **Approved by:** signature ________ date ________

## Example 1: repipe of a two-bath house

Example only. A single-story house, two baths, a kitchen and a laundry. The old galvanized supply lines are replaced with PEX, run through the crawl space and up into the walls.

**Scope:** install new hot and cold supply lines to 14 fixture connections; new main shut-off; 10 new fixture shut-offs with supply lines; about 12 wall openings, each up to 12 by 12 inches; pressure test and inspection; old pipe disconnected and left in place where it cannot be reached.

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| PEX tubing, 3/4 and 1/2 inch | 400 | ft | 1.10 | 440 |
| Fittings, manifold, clamps and hangers | 1 | lot | 380 | 380 |
| Fixture shut-offs with supply lines | 10 | ea | 24 | 240 |
| Main shut-off valve | 1 | ea | 85 | 85 |
| Labor: protection and wall openings | 6 | hr | 110 | 660 |
| Labor: run new lines | 28 | hr | 110 | 3,080 |
| Labor: connect fixtures and test | 10 | hr | 110 | 1,100 |
| Permit and inspection | 1 | lot | 275 | 275 |
| **Total** | | | | **6,260** |

Check the sum: materials are 440 + 380 + 240 + 85 = 1,145. Labor is 44 hours at 110 = 4,840. Add the 275 permit and you get 6,260. Tax, where it applies, goes on top.

**Not included in this example:** drywall patching, texture and paint; drain and waste lines; replacing fixtures; the pipe between the meter and the house.

**Terms in this example:** 2,000 on approval, 2,500 when the rough-in passes inspection, 1,760 on completion.

Look at the three labor lines. If the job runs over, you will know whether it was the openings, the pipe runs or the connections, and the next repipe estimate gets better. A single line called "labor, 44 hours" teaches you nothing.

## Example 2: a small service job

Example only: replace a leaking kitchen faucet and a seized disposal.

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| Trip and diagnosis | 1 | ea | 95 | 95 |
| Kitchen faucet, model agreed with customer | 1 | ea | 220 | 220 |
| Disposal, same size as existing | 1 | ea | 180 | 180 |
| Supply lines and fittings | 1 | lot | 35 | 35 |
| Labor: remove, install, test | 2.5 | hr | 110 | 275 |
| **Total** | | | | **805** |

A small job needs a small estimate. Five lines are enough, and you can write them in the driveway. The point is that the customer approves 805 before you cut the old faucet out, not after.

## How do you price plumbing work: flat rate or hourly?

Both work. They put the risk in different places.

| | Flat price per task | Hours plus materials |
| --- | --- | --- |
| Who carries the risk of a slow job | You | The customer |
| Best for | Faucets, disposals, water heaters, toilets | Leak hunting, old pipe, remodel rough-in |
| What the customer likes | The price does not move | They can see how the time was spent |
| What you need first | Your own average hours for the task | A written rate and an agreed limit |

Many shops quote flat prices for work they do every week and hourly prices when they cannot see the pipe. If you go hourly, write a not-to-exceed figure or a point at which you stop and call. Before you set either price, make sure your hourly number covers drive time, insurance and the van. The steps are in [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate).

## What if the customer supplies the fixture?

Quote it as labor only and write three short sentences on the estimate:

- The customer supplies [fixture, model] and has it on site before the start date.
- If the part is wrong, damaged or missing pieces, the return trip is charged at [amount].
- Our workmanship warranty covers the installation, not the customer's fixture.

This is also a good moment to offer your own option at a second price. Customers often take it once they see that a single company would stand behind both the part and the work.

## What do plumbers forget to put on an estimate?

- [ ] Old shut-offs that will not close, and the time to deal with them
- [ ] Draining the system, and refilling and bleeding it afterwards
- [ ] Crawl space, attic or slab access
- [ ] A second trip for the inspection
- [ ] Parts needed to connect new pipe to old
- [ ] Hauling away the old water heater, tub or cast iron
- [ ] Protecting finished floors
- [ ] Who patches and paints, in writing
- [ ] The hours without water, so the household can plan
- [ ] What happens if the pipe behind the wall is worse than expected

For that last one, one sentence is enough: "Damaged or non-compliant pipe found after opening walls is not included; we will show it to you and price it before continuing." Then use a [change order](/blog/change-order-form-guide) and get it signed before the extra work starts.

## Is a plumbing estimate the same as a scope of work or an invoice?

No. The scope of work describes what will be done in detail and may have no prices. The estimate prices it. The invoice asks for payment afterwards. On a bigger job, write the scope first, using the [plumbing scope of work template](/blog/plumbing-scope-of-work-template), and attach it to the estimate. When the work is done, copy the approved lines to the bill; the [free plumbing invoice template](/blog/free-plumbing-invoice-template) uses the same layout.

## Send plumbing estimates from your phone with ContractorDocs

In ContractorDocs, your trip charge, after-hours rate and common parts sit in a price book, so an estimate like example 2 takes a few taps. For water heaters and other replacements, one estimate can hold good, better and best options, and the customer picks one and signs on their own phone without an account. The approved estimate then converts to an invoice. There is a Free plan, and the [page for plumbers](/for/plumbers) shows a sample water heater estimate. If you only need one document today, use the free [estimate generator](/estimate-generator).

## What this template does not cover

It is made for residential and light commercial jobs. Plan-and-spec bids, gas system design, backflow testing reports and sewer replacement need their own documents. Pipe sizing and code compliance are decisions for the licensed plumber and the local inspector, not for a template.`,
  faq: [
    {
      q: 'How do you write a plumbing estimate?',
      a: 'Visit the site, list the work by fixture and location, price materials from your supplier, price labor by task, then add the permit, exclusions, a valid-until date and a signature line. Say in writing who repairs any opened walls.',
    },
    {
      q: 'Should plumbers charge for estimates?',
      a: 'It depends on the job. Many plumbers price simple replacements for free and charge a diagnosis fee when they must find a problem first. If you charge, tell the customer before the visit and say whether the fee is credited to the work.',
    },
    {
      q: 'What is the difference between a plumbing estimate and a plumbing quote?',
      a: 'An estimate is usually your best calculation and may change; a quote is usually a fixed price. The words are used loosely, so write on the document which one it is. See [estimate vs quote vs bid](/blog/estimate-vs-quote-vs-bid).',
    },
    {
      q: 'How long is a plumbing estimate good for?',
      a: 'As long as you say it is. Pick a period your supplier prices will hold, for example 14 or 30 days, and print the valid-until date on the estimate.',
    },
    {
      q: 'Is there a free plumbing estimate template?',
      a: 'Yes. Copy the one on this page, or fill in the free [estimate generator](/estimate-generator) and preview it without an account; the PDF download comes with a free account.',
    },
  ],
  cta: {
    heading: 'Write your next plumbing estimate before you leave the driveway',
    text: 'Add the lines, your license number and terms, then let the customer approve it on their phone. Free plan, no credit card.',
    href: '/estimate-generator',
    label: 'Make a plumbing estimate',
  },
};

export default post;
