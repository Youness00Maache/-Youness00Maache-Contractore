import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-estimate-a-landscaping-job',
  answer:
    'A landscaping estimate is built from measured quantities, not from a guess per yard: measure each bed and area, convert them to plants, cubic yards of mulch or soil and linear feet of edging, then add labor from your own crew-hours, disposal, delivery, overhead and profit. Maintenance work is priced per visit and multiplied by the number of visits.',
  takeaways: [
    'Measure every bed and area on site and write the depth of mulch or soil you plan to install.',
    'Convert areas to cubic yards (square feet times depth in feet, divided by 27) and round up to what your supplier sells.',
    'Price labor from your own crew-hours on similar work, adjusted for access, slope and removal of old plants.',
    'Removal, disposal and delivery are real lines; they are where landscaping estimates lose money.',
    'Price maintenance per visit, then multiply by the visits in the season, instead of guessing a monthly number.',
  ],
  howTo: {
    name: 'How to estimate a landscaping job',
    totalTime: 'PT1H',
    steps: [
      { name: 'Walk the site and measure', text: 'Measure each bed, lawn area and edge, note depth, slope, access and what has to be removed.' },
      { name: 'Convert areas to materials', text: 'Turn areas into cubic yards of mulch or soil, plant counts by spacing, and linear feet of edging, with waste.' },
      { name: 'Price plants and materials', text: 'Use current supplier prices for plants by size, bulk materials by the yard and edging by the foot.' },
      { name: 'Build labor from crew-hours', text: 'Estimate crew-hours from similar jobs and multiply by your loaded hourly or daily crew cost.' },
      { name: 'Add removal, disposal and delivery', text: 'Price tear-out of old plants and sod, dump fees, and delivery of bulk material.' },
      { name: 'Add overhead and profit and write the terms', text: 'Add overhead and profit, then write the plant warranty, watering responsibility and exclusions.' },
    ],
  },
  body: `Landscaping estimates go wrong in two familiar ways. On installs, the mulch and plants are priced right but the half day of digging out old shrubs and hauling them away is missing. On maintenance, a monthly price set on the spot turns out to cover fewer hours than the yard actually takes.

Both come from pricing by feel. This guide shows how to estimate a landscaping job from measurements: an install worked example, a maintenance example and a checklist. Every price below is an example only; plant, soil and mulch prices change by season and region, so use your supplier's current numbers and your own crew records.

## What goes into a landscaping estimate?

| Group | What to count | Unit |
| --- | --- | --- |
| Plants | Trees, shrubs, perennials, annuals by container size | Each |
| Bulk materials | Mulch, topsoil, compost, gravel, stone | Cubic yards (or tons for stone) |
| Edging and hardscape | Edging, pavers, wall block, landscape fabric | Linear or square feet |
| Labor | Removal, prep, planting, spreading, cleanup | Crew-hours or crew-days |
| Equipment | Sod cutter, mini loader, auger, tiller | Day rental |
| Site costs | Delivery, dump fees, permits if any | Each |
| Overhead and profit | Your business costs and margin | Percentage |

The installs and the maintenance contracts use the same logic: count, price, add labor, add overhead and profit. Only the unit changes.

## Step 1: Walk the site and measure

On the visit, write down for each area:

- Length and width (or a rough shape split into rectangles and triangles)
- What is there now: old plants, sod, rock, weed fabric, stumps
- The depth you plan for mulch or soil
- Slope, drainage problems and how wet the ground is
- Access: can a loader or wheelbarrow reach it, or does everything get carried
- Irrigation lines and anything else buried in the work area

Photos of each area help when you write the estimate and later, if the client asks what was there before. In ContractorDocs, Quick measure converts bed areas into cubic yards of mulch and soil and puts the quantity on the estimate line; the [landscapers page](/for/landscapers) shows the whole setup.

## Step 2: How do you calculate mulch and soil in cubic yards?

For each bed: square feet times depth in feet, divided by 27.

| Depth | Depth in feet | Cubic yards per 100 sq ft |
| --- | --- | --- |
| 2 inches | 0.167 | about 0.62 |
| 3 inches | 0.25 | about 0.93 |
| 4 inches | 0.333 | about 1.23 |

Add the beds together, add a little for settling and spillage, and round up to the amount your supplier delivers. For plants, divide the bed area by the spacing each plant needs, or count from a sketch for shrubs and trees. For edging, measure the bed outlines in linear feet and add waste for curves and joins.

## Step 3: Price plants and materials

Use current prices from your nursery and bulk supplier, by container size for plants. If a client wants options, price them as separate lines rather than mixing them into one total: a basic shrub mix and an upgraded one, shredded hardwood or a premium mulch. That makes a natural [good, better, best](/blog/good-better-best-pricing-for-contractors) estimate, which clients find easier to say yes to than a single price.

## Step 4: How do you price landscaping labor?

Labor is the biggest number and the one most often guessed. Build it from your own records:

1. How many crew-hours did similar work take: removing shrubs, prepping a bed, planting a 3-gallon shrub, spreading a yard of mulch?
2. Adjust up for slope, hard or rocky ground, long carries, tight access and heavy removal.
3. Multiply by your loaded crew cost per hour or per day (wages plus payroll costs).

If you do not have a loaded rate yet, [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate) has the formula. Time sheets from finished jobs are how this line gets more accurate over time.

## Example: a front bed renovation

Example numbers only. Three front beds totaling 600 square feet: remove the old shrubs, amend the soil, plant 12 shrubs and 30 perennials, install 80 feet of edging and 3 inches of mulch. The mulch: 600 times 0.25 is 150 cubic feet, divided by 27 is about 5.6, rounded up to 6 cubic yards.

| Line | Quantity (example) | Amount (example) |
| --- | --- | --- |
| Shrubs, 3-gallon | 12 | $336 |
| Perennials, 1-gallon | 30 | $360 |
| Mulch | 6 cubic yards | $270 |
| Soil amendment | 2 cubic yards | $110 |
| Edging | 80 ft | $240 |
| Labor, crew of three | 1.5 days | $1,575 |
| Removal and dump fees for old shrubs | lot | $150 |
| Bulk material delivery | 1 | $85 |
| Direct cost | | $3,126 |
| Overhead at 15% | | $469 |
| Profit at 12% on cost plus overhead | | $431 |
| Estimate total | | $4,026 |

Notice that labor is about half the direct cost. If you price this job from the plants and mulch alone and add "a bit for labor", it is easy to end up thousands short.

## Example: pricing a maintenance contract

Example numbers only. A weekly mowing and bed-care visit for a mid-size lawn:

1. Time per visit: 1.5 crew-hours on site plus travel time between stops.
2. Cost per visit: crew-hours times your loaded hourly rate, plus fuel and equipment wear. Say it comes to $60.
3. Visits per season: 30 weekly visits.
4. Season total: 30 times $60 is $1,800, before overhead and profit.
5. Billing: many crews divide the season total into equal monthly invoices so the client pays the same amount each month.

Write what each visit includes (mow, edge, blow, weed beds) and what is extra (leaf cleanup, mulch refresh, pruning), so add-ons are priced on their own instead of quietly absorbed. Monthly billing is covered in the [landscaping invoice template](/blog/landscaping-invoice-template).

## What should a landscaping estimate say besides the price?

- Plant warranty: how long, and that it depends on the client watering as instructed
- Who waters after planting, and for how long
- Exclusions: irrigation repairs, drainage work, tree work over a certain height
- What happens if you hit buried rock, roots, old concrete or an irrigation line
- How long the price holds, since plant and material prices move with the season
- Changes after signing, handled by a written [change order](/blog/change-order-form-guide)

If the client asks whether this is an estimate, a quote or a bid, [estimate vs quote vs bid](/blog/estimate-vs-quote-vs-bid) explains the difference in plain words.

## Landscaping estimate checklist

- [ ] Every bed and area measured, with photos
- [ ] Mulch and soil converted to cubic yards and rounded up
- [ ] Plants counted by spacing or from a sketch, priced by container size
- [ ] Edging measured in linear feet with waste
- [ ] Labor from your own crew-hours, adjusted for access and removal
- [ ] Removal, dump fees, delivery and equipment priced
- [ ] Overhead and profit added as separate lines
- [ ] Options shown as separate lines when the client wants choices
- [ ] Plant warranty, watering and exclusions written
- [ ] Expiry date on the estimate

## Sending the landscaping estimate

With ContractorDocs you can measure beds, build the estimate on your phone and send a link the client can approve and sign without an account. Estimates can offer good, better and best plant or material options, and maintenance invoices can repeat on a schedule once the job is won. Try the format with the free [estimate generator](/estimate-generator).

## What this does not cover

Grading, drainage design, retaining walls over a certain height and irrigation design may need licensed specialists or permits depending on where you work. Check local rules before you include them in an estimate.`,
  faq: [
    {
      q: 'How do I calculate how much mulch a job needs?',
      a: 'Multiply the bed area in square feet by the depth in feet and divide by 27 to get cubic yards. At 3 inches deep, 100 square feet needs about 0.93 cubic yards. Round up to what your supplier delivers.',
    },
    {
      q: 'Should I price landscaping per square foot?',
      a: 'Only as a rough range. Removal, access, plant sizes and slope change the cost a lot, so build the real estimate from measured quantities and your own crew-hours.',
    },
    {
      q: 'How do I price a lawn maintenance contract?',
      a: 'Work out the cost per visit from crew-hours and your loaded rate, multiply by the visits in the season, add overhead and profit, and divide into equal monthly payments if the client prefers.',
    },
    {
      q: 'What do landscaping estimates usually forget?',
      a: 'Removing and hauling away old plants and sod, dump fees, delivery of bulk material, equipment rental, and who waters the new plants. See the [landscaping invoice template](/blog/landscaping-invoice-template) for how these lines look on the bill.',
    },
    {
      q: 'Should I offer a plant warranty?',
      a: 'Many landscapers do, for a stated period and on the condition that the client waters as instructed. Write the terms on the estimate so there is no argument if a plant dies.',
    },
  ],
  cta: {
    heading: 'Measure the beds, send the estimate',
    text: 'Turn bed areas into cubic yards, price plants and labor and let the client sign from a link. Free plan available.',
    href: '/for/landscapers',
    label: 'See ContractorDocs for landscapers',
  },
};

export default post;
