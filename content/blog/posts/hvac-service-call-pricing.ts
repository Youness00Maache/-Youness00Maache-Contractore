import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'hvac-service-call-pricing',
  answer:
    'Most HVAC contractors combine both models: a service call (diagnostic) fee that covers the trip, dispatch and diagnosis, then a flat-rate price for the repair once the problem is known, with hourly billing kept for open-ended jobs. Set the fee from your own cost per truck-hour, not from what the company down the road charges.',
  takeaways: [
    'A service call fee pays for the trip and the diagnosis, whether or not the customer approves the repair.',
    'Build your fee from your own cost per truck-hour and average time per call; copy no one else\'s number.',
    'Use flat rates for repairs you can price in advance and hourly for jobs where the scope is unknown.',
    'Show the diagnostic fee on its own line, and say whether it is credited toward an approved repair.',
  ],
  body: `The question every HVAC owner hits: should a service call be a flat fee, an hourly charge, or both? Most shops end up with both, because they answer different questions. The fee answers "what does it cost to send a qualified tech to your house?" The repair price answers "what does it cost to fix it?"

This guide shows how to build a service call fee from your own costs, when flat-rate and hourly pricing each make sense, a worked example with example numbers, and how to show it on the invoice. It gives no market prices: they differ by region and change, so check your own market.

## What is an HVAC service call fee?

A service call fee (also called a trip charge or diagnostic fee) is a charge for sending a technician to diagnose a problem. It covers the drive, the dispatch and booking time, the truck and tools, and the first stretch of diagnosis. It is charged whether or not the customer approves the repair, which is why it must be explained when the job is booked.

Some contractors credit the fee toward the repair if the customer approves it. Others keep it separate. Either is fine; what matters is that it is stated before the visit and written on the invoice.

## How do you set your service call price?

Start with your own numbers, not a competitor's:

| Step | What to work out |
| --- | --- |
| 1. Truck-hour cost | Tech wage plus burden, vehicle, fuel, insurance, tools, phone and software, divided by billable hours |
| 2. Time per call | Average drive, arrival, diagnosis and paperwork for a no-repair visit |
| 3. Overhead share | Office, dispatch and marketing per call |
| 4. Margin | What you want left after all of the above |
| 5. Fee | Truck-hour cost times time per call, plus overhead and margin |

Here is a worked example. Every number is an example, not a recommendation.

| Item | Example |
| --- | --- |
| Truck-hour cost (tech, vehicle, tools) | $85 |
| Average time per call (drive and diagnosis) | 1.25 hours |
| Direct cost per call | $106.25 |
| Overhead per call | $20 |
| Cost per call | $126.25 |
| Margin target 20% on price | price = $126.25 / 0.80 = $157.81 |

So in this example a fee near $158 covers the visit and leaves the margin you wanted. Round to a number you can say on the phone. Our guide to [setting your labor rate](/blog/how-to-set-your-contractor-labor-rate) explains how to work out the truck-hour cost, and the guide to [markup vs margin](/blog/how-to-calculate-job-profit-margin) shows why the margin divides instead of multiplies.

## Flat rate or hourly: which is better for HVAC repairs?

| Model | How it works | Strength | Risk |
| --- | --- | --- | --- |
| Hourly (time and materials) | Hours times rate, plus parts | Fair when the scope is unknown | Customers fear a running meter |
| Flat rate | Fixed price per repair from a price book | Customer knows the price before work starts | You absorb the extra time if it runs long |
| Hybrid | Diagnostic fee, then a flat-rate quote | Clear and fast | Needs a maintained price book |

Hourly suits long diagnostics, duct changes and older systems with unknowns. Flat rate suits repairs you do often: capacitors, contactors, blower motors, standard tune-ups. The price has to include your average time, including the call where the part is on the wrong truck. For how the two billing types compare outside HVAC, see our guide to [time and materials vs fixed price](/blog/time-and-materials-vs-fixed-price-contract).

## How do you quote a repair after the diagnosis?

Once you know the problem, give the customer a written price before you start. A short example, with example numbers:

| Line | Amount |
| --- | --- |
| Service call, diagnosis: failed run capacitor | $158 |
| Run capacitor, installed (flat rate, includes part and labor) | $290 |
| Credit: service call applied to approved repair | -$158 |
| **Total due** | **$290** |

Whether you credit the fee is a business decision. Crediting it makes the repair easier to approve; not crediting it protects your margin on small repairs. Pick one rule and apply it every time. For the paperwork around approvals, see [change orders](/blog/change-order-form-guide) when scope grows mid-job.

## What should an HVAC service call invoice show?

Show the fee and the repair separately, with the equipment and the finding:

- **Equipment:** brand, model, serial number and location of the unit.
- **Complaint and finding:** "No cooling; failed run capacitor."
- **Service call fee:** its own line, credited or not as stated before the visit.
- **Repair:** flat-rate price, or labor hours and parts.
- **Refrigerant:** type and pounds added, if any.

Our [HVAC invoice template](/blog/hvac-invoice-template) has the full field list and two filled-in examples.

## How do you explain the fee to a customer on the phone?

Most pushback comes from surprise, not from the number. Say it early and plainly, in this order: what the fee is, what it covers, and what happens next. For example: "Our service call is [fee]. It covers sending a technician to diagnose the problem. Once we know what is wrong, you get a written price for the repair before we do anything, and you can say no." Then repeat it in the booking confirmation text so it is in writing.

When the customer asks whether the fee is credited, give the answer you decided in advance, every time. Customers compare notes, and different answers on different days read as improvising.

## How should you price after-hours and emergency calls?

Decide the rule before the phone rings at 9 p.m. Common approaches are a higher fee for evenings, weekends and holidays, or a multiplier on the hourly rate after a set time. Whichever you choose, state it when booking and name it on the invoice as its own line, such as "After-hours service call". Add the cost of the extra pay your tech earns to your truck-hour calculation, and do not hide the surcharge inside the labor line, where it looks like padding when the customer reads it later.

## What mistakes make service call pricing fail?

- **Copying a competitor's fee.** Their trucks, wages and overhead are not yours.
- **Not saying the fee up front.** Say it when booking, in the confirmation message and on the estimate.
- **Flat rates with no time built in.** A flat price that assumes a perfect day loses money on the bad ones.
- **No after-hours rule.** Decide in advance what evening and weekend calls cost.
- **Never reviewing.** Check your average time per call and your parts costs every few months.

## HVAC service call pricing checklist

- [ ] Truck-hour cost calculated from real numbers
- [ ] Average time per call measured, not guessed
- [ ] Overhead and margin included in the fee
- [ ] Fee explained when the job is booked
- [ ] Rule for crediting the fee toward repairs decided
- [ ] Flat-rate prices for your ten most common repairs
- [ ] After-hours rule written down
- [ ] Fee on its own line on every invoice

## Using ContractorDocs for HVAC pricing

ContractorDocs (free plan to start) keeps the pricing and the paperwork together. The price book stores your service call fee, flat-rate repairs and parts, so a quote or invoice takes minutes on your phone. Estimates can be signed by the customer on their phone, and invoices carry your own payment link and automatic reminders from your own Gmail. See the [page for HVAC contractors](/for/hvac), try the free [invoice generator](/invoice-generator), and check [pricing](/pricing) for what each plan includes.

## What this guide does not cover

It does not give market prices, which vary by region and change over time, and it does not cover licensing, refrigerant handling rules or consumer pricing laws, which vary by state. Check your state's rules; this is not legal advice.`,
  faq: [
    {
      q: 'What is a service call fee in HVAC?',
      a: 'A charge for sending a technician to diagnose a problem. It covers the trip, dispatch, tools and first stretch of diagnosis, and is charged whether or not the customer approves the repair.',
    },
    {
      q: 'Is HVAC flat-rate pricing better than hourly?',
      a: 'Neither wins everywhere. Flat rate suits repairs you can price in advance and gives customers certainty; hourly suits long diagnostics and unknown scope. Many shops use a diagnostic fee followed by a flat-rate repair price.',
    },
    {
      q: 'Should the service call fee be credited toward the repair?',
      a: 'That is your call. Crediting it can make approval easier; not crediting protects margin on small repairs. Choose one rule, tell the customer before the visit, and show it on the invoice.',
    },
    {
      q: 'How do I calculate my own service call price?',
      a: 'Work out your truck-hour cost, multiply by the average time per call, add overhead, then divide by one minus your target margin. The example in this guide shows the steps with example numbers.',
    },
    {
      q: 'Where does the service call fee go on the invoice?',
      a: 'On its own line, separate from labor, parts and refrigerant. Our [HVAC invoice template](/blog/hvac-invoice-template) shows the layout.',
    },
  ],
  cta: {
    heading: 'Put your service call fee in your price book',
    text: 'Save the fee, flat-rate repairs and parts once, then quote and invoice from your phone. Free plan to start.',
    href: '/for/hvac',
    label: 'See ContractorDocs for HVAC',
  },
};

export default post;
