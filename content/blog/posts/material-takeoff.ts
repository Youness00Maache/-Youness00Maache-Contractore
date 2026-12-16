import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'material-takeoff',
  answer:
    'A material takeoff is the list of every material a job needs, with the quantity and unit of each, measured from the plans or on site. You count items, measure lengths, areas and volumes, add a waste factor, then price each line to build the materials part of the estimate. Labor, equipment and profit come after the takeoff, not inside it.',
  takeaways: [
    'A takeoff answers "how much of what", in a stated unit: each, linear feet, square feet, cubic yards.',
    'Measure first, convert to purchase units second (sheets, boxes, gallons, yards), and round up to what you can buy.',
    'Waste factors belong on their own line so you can see and adjust them; they vary by material and layout.',
    'Write down the assumptions: which plan revision, which rooms, what is excluded.',
    'Every change order needs its own small takeoff, or the job’s material cost drifts away from the estimate.',
  ],
  howTo: {
    name: 'How to do a material takeoff for a small job',
    totalTime: 'PT1H',
    steps: [
      { name: 'Break the job into areas and systems', text: 'Split the job by room or area and by system (framing, drywall, paint, plumbing) so nothing is counted twice.' },
      { name: 'Count, measure and calculate', text: 'Count items, measure lengths and calculate areas and volumes for each area, and write the unit on every line.' },
      { name: 'Convert to purchase units', text: 'Turn square feet into sheets or boxes, cubic feet into cubic yards, and round up to what the supplier sells.' },
      { name: 'Add waste as its own line', text: 'Add a waste percentage per material based on your own past jobs and the layout.' },
      { name: 'Price each line', text: 'Use current supplier prices or your price book and note the date of the prices.' },
      { name: 'Record assumptions and check the total', text: 'Note the plan revision and exclusions, then compare the material total with similar past jobs.' },
    ],
  },
  body: `Most estimating mistakes on small jobs are not pricing mistakes. They are quantity mistakes: one wall forgotten, square feet confused with sheets, no waste, the wrong plan revision. A material takeoff is the step that catches them, and on a small job you can do it with a tape, a notepad and a calculator.

This post explains what a material takeoff is, the units to use, two worked examples (drywall and paint for a room, and a small concrete pad) and a checklist to run before you price anything. Every quantity, coverage figure and waste percentage below is an example only. Use the manufacturer's coverage on the product label, your supplier's current prices and the waste numbers from your own past jobs.

## What is a material takeoff?

A material takeoff (also called a quantity takeoff, or MTO) is a list of the materials a job needs, each with a quantity and a unit. It comes before pricing: first you work out how much of what, then you put prices on it. On larger projects estimators do it from plans with takeoff software; on most residential and service jobs you do it from a site visit and a sketch.

The takeoff covers materials only. Labor, equipment rental, overhead and profit are added in the estimate afterwards. Keeping them apart is what lets you see, later, whether a job lost money on materials or on hours. The [construction estimate template](/blog/construction-estimate-template) shows where the takeoff fits in the full estimate.

## Which units should a material takeoff use?

Every line gets one unit, and the unit decides how you measure it.

| Unit | Short form | Measured as | Typical materials |
| --- | --- | --- | --- |
| Each (count) | EA | Number of items | Fixtures, doors, outlets, anchors |
| Linear feet | LF | Length | Trim, pipe, wire, gutters, framing members |
| Square feet | SF | Length times width | Drywall, flooring, roofing, paint, tile |
| Cubic yards | CY | Length times width times depth, divided by 27 | Concrete, gravel, mulch, soil |
| Purchase unit | sheet, box, gallon, bundle, bag | Converted from the measured unit | What you actually order |

The last row is the one people skip. You measure in square feet, but you buy sheets, boxes and gallons. Convert, then round up to whole purchase units.

## Worked example 1: drywall and paint for one room

Example only: a 12 by 16 foot room with 8 foot walls, one door (3 by 7 feet) and one window (3 by 4 feet). New drywall on walls and ceiling, then two coats of paint.

**Measure:**
- Wall perimeter: 2 times (12 + 16) = 56 linear feet
- Gross wall area: 56 times 8 = 448 square feet
- Openings: door 21 plus window 12 = 33 square feet
- Net wall area: 448 minus 33 = 415 square feet
- Ceiling: 12 times 16 = 192 square feet

**Convert and add waste:**

| Line | Measured | Conversion | Waste (example) | Order |
| --- | --- | --- | --- | --- |
| Drywall, walls and ceiling | 607 SF | 4 by 8 sheet = 32 SF, so 19 sheets | 10% | 21 sheets |
| Wall paint, 2 coats | 830 SF | Example label coverage 350 SF per gallon, so 2.4 gallons | Rounded up | 3 gallons |
| Ceiling paint, 2 coats | 384 SF | Same example coverage, so 1.1 gallons | Rounded up | 2 gallons |
| Baseboard | 56 LF minus 3 LF door = 53 LF | Example 8 ft pieces, so 6.6 pieces | 1 spare | 8 pieces |

Screws, tape and joint compound follow the same pattern: measure, check the coverage the manufacturer states, round up. Some estimators take drywall off by wall to reduce waste on long walls; for one room, total area plus waste is close enough.

## Worked example 2: a small concrete pad

Example only: a 10 by 12 foot pad, 4 inches thick.

1. Area: 10 times 12 = 120 square feet.
2. Thickness in feet: 4 inches divided by 12 = 0.333 feet.
3. Volume: 120 times 0.333 = 40 cubic feet.
4. Cubic yards: 40 divided by 27 = 1.48 cubic yards.
5. Add waste for uneven subgrade and spillage (example 10 percent): 1.63 cubic yards.
6. Round up to what the supplier delivers, and check their minimum load.

Add the gravel base, forms, rebar or mesh and expansion joint as separate lines, each with its own unit. Landscapers do the same math for mulch and soil; our [landscaping estimate guide](/blog/how-to-estimate-a-landscaping-job) has a bed example.

## How much waste should you add to a takeoff?

There is no single right number. Waste depends on the material, the layout and the crew: diagonal tile wastes more than straight lay, a room full of angles wastes more drywall than a box, and a careful crew wastes less than a rushed one. Industry rules of thumb exist, but your own numbers are better.

The practical method: keep waste as a separate percentage on each line, and after each job compare what you ordered with what you used. If you log materials per job (see [material logs for job costing](/blog/material-log-job-costing)), you will have your own waste figures by material within a few jobs.

## What are the most common takeoff mistakes?

The same few errors show up again and again on small jobs:

1. **Mixing units.** A line in square feet priced as if it were sheets, or inches used as feet in a volume. Write the unit on every line and convert in one place.
2. **Counting from the wrong plan.** The client changed the layout after your site visit. Put the plan revision or visit date at the top of the takeoff.
3. **Forgetting what nobody draws.** Fasteners, adhesive, caulk, blocking, transitions, delivery fees. Small lines, but they add up.
4. **Rounding too early.** Round to purchase units at the end of each line, not at every step, or small errors stack.
5. **No takeoff for changes.** A change order that adds a closet adds drywall, trim and paint too. Take it off like a small job, then price the [change order](/blog/change-order-form-guide).

A second person checking your takeoff, even quickly, catches most of these.

## Material takeoff checklist

Run this before you price the takeoff:

- [ ] Plan revision or site visit date written at the top
- [ ] Every room, wall and area on the list, checked against the sketch
- [ ] Openings (doors, windows) subtracted where they matter
- [ ] Every line has a unit and is converted to a purchase unit
- [ ] Waste on its own line per material
- [ ] Fasteners, adhesives and consumables included
- [ ] Delivery charges and supplier minimums noted
- [ ] Exclusions written down (owner-supplied items, work by others)
- [ ] Material total compared with a similar past job

## How do you turn the takeoff into an estimate?

Price each line with current supplier prices (note the date: material prices move), add labor from your own crew-hours, then overhead and profit. Our guide to [setting your labor rate](/blog/how-to-set-your-contractor-labor-rate) covers the labor side.

In ContractorDocs, Quick measure handles the common takeoff math on your phone: Room mode takes standard door and window sizes off the walls, Roof mode turns plan area and pitch into squares with your waste percentage, and Volume mode gives cubic yards, and each result lands on the estimate line with its unit. Lines that match your price book carry your price, unit and kit parts. It is not plan-based takeoff software for large commercial drawings. See the [AI estimate generator](/ai-estimate-generator) or the [free estimate generator](/estimate-generator).

## What this guide does not cover

It does not cover digital takeoff from PDF plans, structural quantities that an engineer must specify, or code requirements for materials (fastener spacing, fire-rated assemblies, concrete strength), which depend on your local code and the plans.`,
  faq: [
    {
      q: 'What is the difference between a material takeoff and an estimate?',
      a: 'The takeoff lists quantities: how much of each material. The estimate puts prices on those quantities and adds labor, equipment, overhead and profit to reach the price the client sees.',
    },
    {
      q: 'Is a quantity takeoff the same as a material takeoff?',
      a: 'They are closely related and often used for the same thing. Some estimators use quantity takeoff more broadly, including counts for labor items, while a material takeoff lists only what has to be bought.',
    },
    {
      q: 'Do I need software to do a material takeoff?',
      a: 'Not for most small jobs. A sketch, a tape measure and a calculator are enough. Software helps with large plan sets; for site-measured jobs, a phone tool like Quick measure in ContractorDocs does the conversions.',
    },
    {
      q: 'How do you convert square feet to cubic yards?',
      a: 'Multiply the area in square feet by the depth in feet (inches divided by 12), then divide by 27. For example, 120 square feet at 4 inches deep is 40 cubic feet, or about 1.48 cubic yards.',
    },
    {
      q: 'Should the client see my material takeoff?',
      a: 'Usually they see the priced material lines on the estimate, not your working sheet. For cost-plus or time-and-materials jobs the contract may require more detail; see our [cost-plus contract guide](/blog/cost-plus-contract-for-contractors).',
    },
  ],
  cta: {
    heading: 'Turn your takeoff into a priced estimate',
    text: 'Measure rooms, roofs and volumes on your phone, pull prices from your price book and send the estimate for signature. Start on the free plan.',
    href: '/auth/signup',
    label: 'Try ContractorDocs free',
  },
};

export default post;
