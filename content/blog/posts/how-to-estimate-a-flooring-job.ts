import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-estimate-a-flooring-job',
  answer:
    'To estimate a flooring job, measure each room in square feet, add a waste allowance for cuts, round up to whole boxes, then add underlayment, trim, removal of the old floor, prep, labor and your markup. Price it as a list of lines, not one number per square foot, so you can show the client exactly what is included and what is not.',
  takeaways: [
    'Measure every room, subtract only what the floor will not cover, and add waste before you order.',
    'Round material up to whole boxes, because you cannot buy half a box.',
    'Price removal, prep, underlayment, transitions and trim as separate lines; they are where margin disappears.',
    'Test the subfloor before you quote, and write down what happens if it is worse than expected.',
    'Check your result against a price per square foot, but never quote from that number alone.',
  ],
  howTo: {
    name: 'How to estimate a flooring job',
    totalTime: 'PT45M',
    steps: [
      { name: 'Measure each room', text: 'Measure length and width of every area, multiply to get square feet, and add the rooms together.' },
      { name: 'Add a waste allowance', text: 'Add extra for cuts and mistakes, more for diagonal or patterned layouts, then round up to whole boxes.' },
      { name: 'List the materials', text: 'Include flooring, underlayment, adhesive or fasteners, transitions and trim, not only the flooring itself.' },
      { name: 'Price removal and prep', text: 'Add the old floor removal and disposal, and an allowance for leveling or repairs to the subfloor.' },
      { name: 'Price the labor', text: 'Use your installation rate per square foot or your hours times your labor rate, and add trim time.' },
      { name: 'Add markup and write the exclusions', text: 'Add overhead and profit, then write what is not included, such as moving furniture or subfloor repair beyond the allowance.' },
    ],
  },
  body: `A client says: "It's just a living room and a hallway, how much for new vinyl plank?" It sounds like a one-number answer. Then you look under the carpet, find a sloped corner and a swollen subfloor by the door, and the quote that looked simple is not.

Flooring estimates go wrong in the same few places: the measurements, the waste, the work around the flooring and the surprises under it. This guide walks through a clean method with a worked example. The prices are examples only, because materials and labor rates change by region and by year, so use your own supplier prices.

## How do you estimate a flooring job?

Use six steps, in this order:

1. Measure the area.
2. Add waste and round up to boxes.
3. List every material, not only the flooring.
4. Price removal and prep.
5. Price the labor.
6. Add overhead and profit, and write the exclusions.

Everything in this guide follows that order, so you can copy it onto your own estimate.

## How do you measure for flooring?

Measure each room separately, length times width, in feet. Then add the rooms together. For odd shapes, split the room into rectangles and add them.

| Area | Length (ft) | Width (ft) | Square feet |
| --- | --- | --- | --- |
| Living room | 14 | 18 | 252 |
| Hallway | 12 | 3.5 | 42 |
| **Total** | | | **294** |

Subtract only what the floor really will not cover, such as a kitchen island or a built-in. Do not subtract closets you are also doing, and do not subtract the small areas under the toe kick unless your product stops there. Photograph and sketch every room, so you can show the client what you measured.

## How much extra should you order for waste?

Cuts, bad boards and mistakes use up material. Many installers add around 5 to 10 percent for a straight layout, and more for diagonal, herringbone or tile with a pattern. Your supplier or the manufacturer's installation guide may give a figure for the product. Follow it.

In the example: 294 square feet plus 10 percent is 323.4. If one box covers 20 square feet, you need 16.2 boxes, so you round up to **17 boxes, or 340 square feet**. Buying the whole box also helps you keep a few extra planks for future repairs, which is worth telling the client.

Buy from the same lot when you can, because color can vary between production runs.

## What materials besides flooring should be on the estimate?

New contractors often price only the flooring, then pay for the rest out of profit. List all of it:

- Underlayment or moisture barrier, if the product needs it
- Adhesive, fasteners or glue, depending on the system
- Transitions at doorways and where floors change
- Baseboard or quarter round to cover the expansion gap
- Leveling compound for low spots
- Blades, tape and disposal bags

Each of those is a line on the estimate. If the price book in your software has them stored, adding them takes seconds. If it does not, you will forget at least one.

## How do you price removal, prep and the subfloor?

This is where the surprise lives. Old carpet and pad are fairly predictable. Glued-down vinyl, tile or hardwood is not.

| Existing floor | Typical issue | How to handle it in the estimate |
| --- | --- | --- |
| Carpet and pad | Tack strips, staples | A per-square-foot removal line |
| Glued vinyl | Residue, thin layers | Removal line plus a prep allowance |
| Tile | Heavy, slow, can damage the subfloor | Quote separately, after a test area |
| Hardwood | Nails, refinishing options | Ask whether it stays and is refinished |

Write down your assumption and its limit. For example: "Includes leveling up to 150 for minor low spots. Subfloor repair beyond that will be priced on a signed change order." That sentence turns an argument into a form. See our guide to the [change order form](/blog/change-order-form-guide).

If you see moisture, mold or movement, say so in the estimate and recommend that it be fixed before installation. Do not install over a problem you can see.

## Example: a flooring estimate with the math

An example with 294 square feet of luxury vinyl plank over carpet. All unit prices are examples.

| Line | Quantity | Unit price | Amount |
| --- | --- | --- | --- |
| Vinyl plank, 17 boxes at 20 sq ft | 340 sq ft | 3.20 | 1,088.00 |
| Underlayment, one roll | 1 | 125.00 | 125.00 |
| Transitions | 3 | 28.00 | 84.00 |
| Quarter round | 120 ft | 1.10 | 132.00 |
| Remove carpet and pad, dispose | 294 sq ft | 0.90 | 264.60 |
| Install flooring | 294 sq ft | 2.50 | 735.00 |
| Prep and leveling allowance | 1 | 150.00 | 150.00 |
| **Direct cost** | | | **2,578.60** |

Now add your markup. A markup of 25 percent on cost gives 2,578.60 times 1.25, or **3,223.25**. That works out to a 20 percent margin on the price, and about 10.96 per square foot installed. If you are unsure which is which, [how to calculate job profit margin](/blog/how-to-calculate-job-profit-margin) explains markup and margin.

Notice that the flooring itself is only about a third of the price. A client who compares your 3,223 with a "3.20 per square foot" ad is comparing only the first line.

## How do you check the estimate with a price per square foot?

Divide your total by the area: 3,223.25 divided by 294 is about 10.96. Compare that with your last few similar jobs. If you usually land at 9 to 12 for this kind of work, you are in range. If you come out at 6, you probably left something out.

Use this as a sanity check only. A per-square-foot number hides stairs, small rooms with many cuts and difficult prep, which is why it must not be what you quote.

## What should the flooring estimate say it does not include?

Write exclusions plainly. A short list:

- [ ] Moving furniture and appliances, unless included
- [ ] Subfloor repair beyond the stated allowance
- [ ] Removal of tile, hardwood or glued floors not listed
- [ ] Baseboard replacement, if only quarter round is included
- [ ] Stairs, unless priced as a line
- [ ] Any product the client supplies, and its warranty
- [ ] Permits or inspections, if required where you work

Add your payment terms and the validity period. A [construction estimate template](/blog/construction-estimate-template) shows where these go.

## Common mistakes to avoid

1. **Measuring once.** Measure twice, and sketch the rooms.
2. **Forgetting waste, or forgetting to round up to boxes.**
3. **Quoting without looking at the subfloor.**
4. **Leaving out transitions and trim.**
5. **Using last year's material prices.** Update them every time.
6. **Pricing everything in one lump.** The client cannot see what to remove to save money.

Offering options helps. A basic, a mid-range and a premium product on one estimate lets the client choose, and our post on [good, better, best pricing](/blog/good-better-best-pricing-for-contractors) shows how.

## Send the flooring estimate so the client can sign it

Once the lines are right, the estimate should be easy to approve. In ContractorDocs you build the estimate from your price book, offer options if you like, and send a link; the client approves and signs on a phone with no account. The estimate, change orders and invoice then stay together on the same job. Start with the [estimate generator](/estimate-generator) on the Free plan, or see the [12 document types](/features#documents).

## What this guide does not cover

Tile, natural stone, hardwood sanding and finishing, stairs and radiant heat all have their own methods and risks. Waste rates, moisture limits and installation rules depend on the product, so follow the manufacturer's instructions and your local requirements.`,
  faq: [
    {
      q: 'How do I calculate square footage for flooring?',
      a: 'Multiply the length by the width of each room in feet, then add the rooms together. For odd shapes, split the room into rectangles. Add waste before you order.',
    },
    {
      q: 'How much waste should I add to a flooring estimate?',
      a: 'Many installers add around 5 to 10 percent for a straight layout and more for diagonal or patterned layouts. Check the manufacturer’s guide and round up to whole boxes.',
    },
    {
      q: 'Should I price flooring per square foot or by line items?',
      a: 'Use line items for the quote and per square foot as a check. Line items show the client what is included and keep you from forgetting removal, prep and trim.',
    },
    {
      q: 'What costs do flooring contractors forget the most?',
      a: 'Transitions, trim, underlayment, disposal of the old floor and subfloor prep. Put each one on its own line so it is priced.',
    },
    {
      q: 'What if the subfloor is worse than expected?',
      a: 'Include a prep allowance in the estimate and say that extra repair will be priced on a signed [change order](/blog/change-order-form-guide) before you do it.',
    },
  ],
  cta: {
    heading: 'Build the flooring estimate from your price book',
    text: 'Add the lines, offer options, and send it for a signature on the client’s phone. Free plan, no credit card.',
    href: '/estimate-generator',
    label: 'Create an estimate',
  },
};

export default post;
