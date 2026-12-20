import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-estimate-a-concrete-job',
  answer:
    'A concrete estimate starts with volume: length times width times thickness in feet, divided by 27, gives cubic yards, plus a waste allowance. Then add the base, forms, reinforcement, labor from your own crew-hours, equipment, demolition, overhead and profit, and use a price per square foot only to check the finished total.',
  takeaways: [
    'Cubic yards = length x width x thickness (all in feet) / 27; convert inches to feet before you multiply.',
    'Add waste for uneven subgrade and spillage, then round up to the increment your ready-mix supplier sells.',
    'The base, forms and reinforcement are separate lines, and so are demolition and haul-away of old concrete.',
    'Labor comes from your own crew-hours for prep, pour and finish; it is usually the line that decides profit.',
    'Check the total per square foot against your past jobs, but never start the estimate from that number.',
  ],
  howTo: {
    name: 'How to estimate a concrete job',
    totalTime: 'PT1H',
    steps: [
      { name: 'Visit the site and measure', text: 'Measure every slab, note the thickness, slope, access for the truck, the old concrete to remove and the soil conditions.' },
      { name: 'Calculate the cubic yards', text: 'Multiply length by width by thickness in feet, divide by 27, add waste and round up to your supplier increment.' },
      { name: 'Take off base, forms and reinforcement', text: 'Price the gravel base, form boards and stakes by the perimeter, rebar or mesh, joints, sealer and fasteners.' },
      { name: 'Price labor and equipment', text: 'Estimate crew-hours for excavation, base, forms, pour and finish, and add pump, compactor or other rentals.' },
      { name: 'Add demolition, overhead and profit', text: 'Add tear-out and haul-away, permit if needed, then overhead and profit as separate lines, and check the price per square foot.' },
    ],
  },
  body: `Most concrete calls start the same way: "how much for a patio?" A per-square-foot number is tempting, but a flat pad with truck access and a pad behind the house that needs a pump, old concrete broken out and a thicker section for a hot tub are not the same job, even at the same size.

This guide builds a concrete estimate in the order you build the slab: measure, volume, base, forms and steel, labor, then the extras. All prices and hours below are examples only. Ready-mix, gravel and rental prices change and differ by region, and your crew's speed is your own. Permits, thickness and reinforcement requirements for driveways and structural work come from your local building department; this is general information, not engineering or legal advice.

## What goes into a concrete estimate?

| Group | What it covers | How you count it |
| --- | --- | --- |
| Concrete | Ready-mix or bagged mix | Cubic yards from the volume formula, plus waste |
| Base | Gravel or crushed stone, compaction | Cubic yards or tons from area times base depth |
| Forms | Boards, stakes, screws, form release | Linear feet of perimeter |
| Reinforcement | Rebar, wire mesh or fiber, chairs | By area and spacing, or per the plans |
| Finishing materials | Expansion joint, sealer, curing compound | Per job or per square foot |
| Labor | Excavation, base, forms, pour, finish, joints, strip | Crew-hours from your past jobs |
| Equipment | Pump, compactor, saw, mixer, skid steer | Per day or per job |
| Demolition | Breaking out and hauling old concrete | Separate line, by area and thickness |
| Overhead and profit | Your business costs and margin | Percentage or amount on top |

## How do you calculate cubic yards of concrete?

Use the same units for everything. Convert inches of thickness to feet first (4 inches = 0.333 ft, 5 inches = 0.417 ft, 6 inches = 0.5 ft), then:

**Cubic yards = length (ft) x width (ft) x thickness (ft) / 27**

There are 27 cubic feet in a cubic yard because a yard is 3 feet on each side.

Example: a 12 x 16 ft patio at 4 inches is 12 x 16 x 0.333 = 64 cubic feet. Divided by 27, that is about 2.37 cubic yards.

Then add waste. Subgrade is never perfectly flat, forms bow a little and some concrete stays in the chute. Many contractors add 5 to 10 percent, more on rough ground; use what your own jobs show. With 10 percent, the patio needs about 2.6 yards. Round up to the increment your ready-mix supplier sells and ask about any minimum-order or short-load charge for small pours; it belongs on the estimate if they charge one.

For irregular shapes, split the slab into rectangles and add them up. For a round pad, area is 3.14 x radius x radius. For footings and thickened edges, calculate them as their own rectangles and add them to the slab volume; the [material takeoff](/blog/material-takeoff) guide shows the same method for other materials.

## Example: estimating a 12 x 16 patio

Example only, with made-up but consistent numbers, for a new 4-inch patio with good access and no old concrete to remove.

| Item | Qty | Unit | Unit price | Amount |
| --- | --- | --- | --- | --- |
| Ready-mix concrete (2.37 CY + waste, rounded) | 3 | CY | 180 | 540 |
| Gravel base, 4 inches, compacted | 2.5 | CY | 50 | 125 |
| Forms and stakes (perimeter 56 ft) | 56 | ft | 2 | 112 |
| Wire mesh and chairs | 1 | lot | 150 | 150 |
| Expansion joint, sealer, misc. | 1 | lot | 90 | 90 |
| Plate compactor rental | 1 | day | 90 | 90 |
| Labor: dig, base, forms, pour, finish, strip | 26 | crew-hr | 65 | 1,690 |
| Overhead and profit | 1 | lot | 600 | 600 |
| **Total** | | | | **3,397** |

Check the math: materials 540 + 125 + 112 + 150 + 90 = 1,017; equipment 90; labor 26 x 65 = 1,690; subtotal 2,797; plus 600 overhead and profit = 3,397. That is about 17.70 per square foot on 192 square feet. Compare that with what your own similar patios came to; if it is far off, look for a missing line or a wrong hour count, not for a market average.

The 26 crew-hours are the example contractor's own record for a pad this size: excavation and base, setting forms, the pour and finish, cutting control joints and stripping the forms the next day. If you do not know your numbers yet, track hours on your next three jobs; [construction time sheet tracking](/blog/construction-time-sheet-tracking) shows a simple way.

## Example: what changes on a driveway?

A 20 x 40 ft driveway is 800 square feet. At 4 inches it is 800 x 0.333 = 266.7 cubic feet, or about 9.9 cubic yards before waste; at 5 inches it is about 12.3. That one inch adds more than two yards of concrete, which is why the thickness belongs in writing on the estimate.

Driveways usually add lines a patio does not have: breaking out and hauling away the old drive, a thicker or reinforced section where vehicles turn, an apron where it meets the street (often with city rules and a permit), more forms, saw-cut control joints and sometimes a pump if the truck cannot reach. Price each as its own line so the customer sees why the number is what it is.

## What do concrete contractors forget to include?

- [ ] Demolition and haul-away of old concrete, priced by area and thickness
- [ ] Disposal or dump fees for the broken concrete and spoils
- [ ] Extra base where the soil is soft or the grade is low
- [ ] Pump truck or a long wheelbarrow run when the truck cannot reach
- [ ] Short-load or minimum-order charge on small pours, if your supplier has one
- [ ] Hot or cold weather measures (blankets, curing, schedule risk)
- [ ] Saw-cutting control joints and the saw rental
- [ ] Permit and inspection where your city requires one
- [ ] Locating utilities before you dig
- [ ] Restoring the lawn or landscaping disturbed by the work

Anything you cannot know before you dig, such as buried debris or a soft spot, belongs in the exclusions with a sentence saying how it will be priced if found. When it happens, write a change order before the extra work; see the [change order form guide](/blog/change-order-form-guide).

## How do you price concrete work: per square foot or per job?

Customers think per square foot, and it is a useful check. But build the price from the lines above and divide at the end, not the other way round. Small jobs cost more per square foot because setup, travel and minimum charges do not shrink with the slab. A 100-square-foot pad can cost far more per foot than a 1,000-square-foot one.

Two more checks before you send it. First, make sure your hourly rate covers your overhead and the time between jobs; [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate) walks through it. Second, look at the margin, not only the markup: [how to calculate job profit margin](/blog/how-to-calculate-job-profit-margin) explains the difference. For bigger jobs, offering options such as broom finish, stamped border or full stamped surface often wins more work than one price; see [good, better, best pricing](/blog/good-better-best-pricing-for-contractors).

## What should the written concrete estimate say?

Spell out the slab size and thickness, the base depth, the reinforcement, the finish, the joint layout, what happens to old concrete, who pulls the permit, the curing time before foot and vehicle traffic, what is excluded, the price, the deposit and the payment terms, and a valid-until date because ready-mix prices change. The customer signs it before you order concrete.

## Build concrete estimates in ContractorDocs

ContractorDocs' Quick measure works out volume in cubic yards and puts the result on the estimate line, and the price book keeps your repeat lines (concrete per yard, base per yard, forms per foot, crew-hour rate) so a new estimate takes minutes. Offer good, better and best finishes on one estimate, send an approval link the customer signs on their phone, and turn the signed estimate into an invoice when the job is done. Try it on the free plan with the [estimate generator](/estimate-generator) or see all [features](/features).

## What this guide does not cover

Structural slabs, foundations, retaining walls and commercial flatwork need engineered plans and specifications; follow them, not a rule of thumb. Mix design, thickness and reinforcement requirements are decisions for the plans, the engineer or the local building department.`,
  faq: [
    {
      q: 'How do I calculate how much concrete I need?',
      a: 'Multiply length by width by thickness, all in feet, and divide by 27 to get cubic yards. A 12 x 16 ft slab at 4 inches is about 2.37 cubic yards; add 5 to 10 percent waste and round up to your supplier increment.',
    },
    {
      q: 'How much waste should I add to a concrete estimate?',
      a: 'Many contractors add 5 to 10 percent, more on uneven ground or with many edges. Use what your own past pours show.',
    },
    {
      q: 'Should I price concrete per square foot?',
      a: 'Use it as a check, not as the method. Build the estimate from concrete, base, forms, steel, labor, equipment and extras, then divide by the area to compare with your past jobs.',
    },
    {
      q: 'What should be on a concrete estimate?',
      a: 'The slab size and thickness, base, reinforcement, finish, joints, demolition, permit, exclusions, total, deposit, payment terms and a valid-until date. The [construction estimate guide](/blog/construction-estimate-template) has a general layout you can adapt.',
    },
    {
      q: 'How do I estimate labor for a concrete job?',
      a: 'From your own crew-hours on similar jobs: excavation and base, forms, pour and finish, joints and stripping. Multiply by your labor rate, and track hours on every job so the next estimate is better.',
    },
  ],
  cta: {
    heading: 'Measure, price and send the concrete estimate',
    text: 'Quick measure gives the cubic yards, your price book fills the lines, and the customer signs on their phone. Free plan, no credit card.',
    href: '/estimate-generator',
    label: 'Make a concrete estimate',
  },
};

export default post;
