import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'final-walkthrough-checklist',
  answer:
    'A final walkthrough checklist is the list a contractor and client go through together at the end of a job: every room and system checked, open items written on a punch list with a date, manuals, warranties and permits handed over, and a sign-off. Run it before the final invoice, so the final payment follows a signed walkthrough.',
  takeaways: [
    'Do your own pre-walkthrough the day before; the client walkthrough should find little you did not already know.',
    'Walk room by room in a fixed order and check function, finish and cleanup in each one.',
    'Every open item goes on a written punch list with who fixes it and by when, not a verbal promise.',
    'Hand over the paper on the spot: final inspection, manuals, warranty letter, paint colors and model numbers.',
    'Get a signature that says what was accepted and what is still open, then send the final invoice.',
  ],
  howTo: {
    name: 'How to run a final walkthrough with a client',
    totalTime: 'PT1H',
    steps: [
      { name: 'Do a pre-walkthrough yourself', text: 'Walk the job the day before with the checklist and fix what you can before the client sees it.' },
      { name: 'Book the walkthrough after the final inspection', text: 'Schedule it in daylight, after the final inspection has passed, with the decision-maker present.' },
      { name: 'Walk room by room in a fixed order', text: 'Check function, finish and cleanup in each room and test every fixture, switch and appliance you installed.' },
      { name: 'Write open items on a punch list', text: 'Record each item with its location, a photo, who fixes it and a target date.' },
      { name: 'Hand over documents', text: 'Give the client the inspection sign-off, manuals, warranty letter and a list of materials and colors used.' },
      { name: 'Get the sign-off and send the final invoice', text: 'Have the client sign what was accepted and what remains open, then send the final invoice.' },
    ],
  },
  body: `The final walkthrough is the last time the client sees the job with you standing next to them. Run it well and it ends with a signature, a short punch list and a final payment. Run it loosely and it ends with "we will call you about a few things", a list that keeps growing by text message and a final invoice that sits unpaid until every one of them is done.

Most final walkthrough checklists online are written for home buyers checking a house before closing. This one is for the contractor who has to run the meeting: what to check, in what order, what to hand over and how to close it out. It applies to remodels, additions, repairs and most trade jobs; skip the rows that do not fit your work.

## When should the final walkthrough happen?

After the final inspection has passed and the site is clean, not before. Walking a job with tools on the floor and dust on every surface invites a long list of cosmetic items that would have disappeared with cleanup.

A few practical rules:

- Schedule it in daylight. Paint and drywall flaws that look fine at night show up the next morning.
- Make sure the person who decides on payment is there, not only the person who happened to be home.
- Allow enough time: about an hour for a kitchen or bath, longer for a whole-house job (an example, not a rule).
- Tell the client in advance what will happen: walk, list, documents, sign-off, final invoice.

## Final walkthrough checklist (room by room)

Walk in a fixed order, for example from the front door clockwise, so nothing is skipped. In each room, check three things: does it work, does it look finished, is it clean.

| Area | Check | Typical items found |
| --- | --- | --- |
| Walls and ceilings | Paint coverage, nail pops, patches, caulk lines | Touch-ups, missed caulk at trim |
| Floors | Scratches, gaps, transitions, grout, cleanliness | Scuffs from moving appliances |
| Doors and windows | Open, close, latch, lock, weatherstrip, screens | Door rubs, missing stops |
| Cabinets and trim | Alignment, doors and drawers, hardware, filler strips | Hinge adjustment, missing bumpers |
| Plumbing | Every faucet, drain, toilet, shut-off; look for drips | Slow drain, loose handle |
| Electrical | Every switch, outlet, GFCI, light, fan; panel labels | Unlabeled breaker, missing cover plate |
| HVAC | Heating and cooling run, vents open, thermostat set | Register not reinstalled |
| Appliances | Installed, level, running, protective film removed | Dishwasher not secured |
| Exterior | Grading, gutters, siding, paint, debris | Leftover materials by the garage |
| Site | Dumpster gone, lawn and driveway, temporary protection removed | Tape residue on floors |

Test things in front of the client. Running every faucet and flipping every switch takes a few minutes and avoids the call next week saying something never worked.

## What should a contractor check before the client walkthrough?

The day before, walk the job alone (or with your lead) using the same checklist. Fix what you can on the spot. This pre-walkthrough is the difference between a client walkthrough with three small items and one with thirty.

- [ ] Final inspection passed and the sign-off is in hand
- [ ] All trades finished; no open work from subs
- [ ] Every room cleaned, including inside cabinets and window tracks
- [ ] Protective film, tape and floor protection removed
- [ ] Leftover materials removed or set aside for the client as agreed
- [ ] Touch-up paint, spare tile and spare parts labelled for the client
- [ ] Manuals, warranty cards and model numbers collected in one folder
- [ ] Punch list from earlier inspections fully closed
- [ ] Final invoice drafted with all approved change orders included

## How do you handle items the client finds?

Write every item down during the walk, in front of the client, with a location and a photo. Do not argue about each one in the moment. Sort them afterwards:

1. **Your work, clearly unfinished or damaged:** goes on the punch list with a date.
2. **Outside the scope:** say so calmly, point to the signed scope, and offer a change order if they want it done.
3. **Normal behaviour of the material** (small hairline cracks in new drywall, slight color variation in natural stone): explain it, and note it on the list as discussed.

Before you leave, book the return visit for the open items while everyone is still standing in the kitchen. A date agreed face to face gets kept far more often than one arranged by text a week later, and the client sees that the list has an end. When you come back, walk the fixed items with the client and mark each one verified.

The [punch list template](/blog/punch-list-template-for-contractors) shows a format that works: one line per item, location first, who fixes it, the target date and a verified column. In ContractorDocs every job has a Punch list tab where you type one item per line while you walk, mark items done and then verified, and attach a before and after photo to each one.

## What documents should you hand over at the final walkthrough?

The handover is part of the walkthrough, not something you email later and forget.

| Document | Why the client needs it |
| --- | --- |
| Final inspection sign-off or permit card | Proof the work passed inspection |
| Manuals and manufacturer warranty cards | Registration and maintenance |
| Your [warranty letter](/blog/contractor-warranty-letter-template) | What you cover, for how long, how to claim |
| Materials list: paint colors, tile, fixture models | Repairs and matching later |
| Lien waivers, where they apply | Shows suppliers and subs were paid (rules vary by state) |
| Certificate of completion, if your contract uses one | Formal record that the work is complete |

If the contract or the lender needs a formal completion document, the [certificate of completion guide](/blog/certificate-of-completion-construction) has a template.

## Should the final payment wait until the walkthrough is signed?

In most contracts, yes: the final payment is due at substantial completion or after the final walkthrough, as your contract says. Two common ways to handle open punch list items:

- **Pay in full, items scheduled:** the client pays the final invoice and the short list is fixed by an agreed date.
- **Hold back a small amount:** the client holds a stated amount, tied to the open items, until they are done.

Example only: on a final invoice of 8,000 dollars with three small open items, the contract might let the client hold back 500 dollars until the items are verified. Write the amount and the date on the sign-off so it does not become an open-ended hold. How much can be withheld, and when, depends on your contract and your state, and this is not legal advice. The [job closeout checklist](/blog/job-closeout-checklist-for-contractors) covers the rest of the closeout, from the last lien waiver to filing the job.

## What does the walkthrough sign-off say?

Keep it short and specific:

- The job, the address and the date of the walkthrough
- "The work listed in the contract and change orders numbered 1 to 3 has been reviewed."
- The open items, by number, with the target date for each
- Any amount held back and when it will be released
- Signatures of the client and the contractor

In ContractorDocs a work order has a completion sign-off section for exactly this, and the final invoice can be sent right after from the same job. See the [features overview](/features) or create a [free invoice](/invoice-generator) for the final bill.

## What this checklist does not cover

It is not a home inspection and it is not a buyer's pre-closing walkthrough. It does not decide disputes over workmanship standards, which depend on your contract, local code and sometimes your state's rules for residential contractors.`,
  faq: [
    {
      q: 'What is a final walkthrough in construction?',
      a: 'It is the meeting at the end of a job where the contractor and the client check the finished work together, list any open items on a punch list, hand over documents and sign off before the final payment.',
    },
    {
      q: 'Who should attend the final walkthrough?',
      a: 'The client who decides on payment, the contractor or project lead, and on larger jobs the sub responsible for the main open items. Keep it small so decisions can be made on the spot.',
    },
    {
      q: 'What is the difference between a final walkthrough and a punch list?',
      a: 'The walkthrough is the meeting; the punch list is the written list of open items that comes out of it. Our [punch list template](/blog/punch-list-template-for-contractors) shows how to track each item to done.',
    },
    {
      q: 'Can a client refuse to pay until every punch list item is done?',
      a: 'It depends on the contract and on state rules. Many contracts tie final payment to substantial completion and allow a stated holdback for open items. Write the holdback amount and date on the sign-off. This is not legal advice.',
    },
    {
      q: 'How long does a final walkthrough take?',
      a: 'As an example, about an hour for a kitchen or bathroom remodel and longer for a whole house. A pre-walkthrough the day before keeps it short.',
    },
  ],
  cta: {
    heading: 'Close every job with a signed walkthrough',
    text: 'Track punch list items with photos, record the completion sign-off and send the final invoice from the same job. Free plan available.',
    href: '/auth/signup',
    label: 'Try ContractorDocs free',
  },
};

export default post;
