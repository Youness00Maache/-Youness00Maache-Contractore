import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-estimate-a-drywall-job',
  answer:
    'A drywall estimate starts with the board area: add the walls (perimeter times height) and ceilings, add waste, and divide by the sheet size to get the sheet count. Then add mud, tape, bead and screws, price hanging and finishing as separate labor lines, and add delivery, disposal, overhead and profit. The finish level changes the labor more than anything else.',
  takeaways: [
    'Measure walls and ceilings separately; ceilings take longer to hang and finish per square foot.',
    'Write the finish level (0 to 5) on the estimate. "Ready for paint" means different things to different people.',
    'Price hanging and finishing as two labor lines, because they run over for different reasons.',
    'Check how the sheets get into the room before you choose 8-foot or 12-foot boards.',
    'Compare the total with your own past price per square foot before you send it.',
  ],
  howTo: {
    name: 'How to estimate a drywall job',
    totalTime: 'PT1H',
    steps: [
      { name: 'Measure walls and ceilings', text: 'For each room, multiply the perimeter by the wall height, then add the ceiling length times width.' },
      { name: 'Turn the area into sheets', text: 'Add waste, divide by the square feet in the sheet you will use, and round up.' },
      { name: 'Add finishing materials', text: 'Work out compound, tape, corner bead and screws from the coverage printed on the products you buy.' },
      { name: 'Set the finish level and price the labor', text: 'Agree the finish level, then estimate hanging hours and finishing hours separately from your own past jobs.' },
      { name: 'Add site costs, overhead and profit', text: 'Add delivery, stocking, disposal and protection, then overhead and profit, and check the price per square foot.' },
    ],
  },
  body: `Drywall looks like an easy job to price. Measure the room, count the sheets, multiply. The sheets are rarely where the money goes missing, though. It goes into carrying boards down a basement stair, a third coat nobody mentioned, and a client who expected glass-smooth walls when you priced for texture.

This guide goes through a drywall estimate in five steps, with one basement example carried all the way to a total. Every price, hour and percentage is an example. Put in your supplier's prices and the hours from your own jobs.

## What goes into a drywall estimate?

| Line | How you measure it | Notes |
| --- | --- | --- |
| Board | Square feet, then sheets | Separate standard, moisture-resistant and fire-rated board |
| Finishing materials | Per product coverage | Compound, tape, corner bead, screws |
| Hanging labor | Hours, or per square foot from your records | Ceilings, tall walls and angles are slower |
| Finishing labor | Hours, by finish level | Includes drying time between coats, so extra trips |
| Delivery and stocking | Each | Stairs and upper floors cost more |
| Protection, cleanup, disposal | Each | Dust control in occupied homes |
| Overhead and profit | Percentage | Your own numbers |

If the job includes tearing out old board, give demolition its own line. It has its own labor, dust and dump cost.

## Step 1: How do you measure for drywall?

For each room:

- **Walls:** add up the four sides to get the perimeter, then multiply by the wall height.
- **Ceiling:** length times width.
- **Openings:** many estimators leave normal doors and windows in the count, because the cut-outs become scrap anyway. Take out big openings, such as a garage door or a wall of glass.

Write down anything that slows the work: ceilings above 8 feet, soffits, arches, closets, stairwells and lots of outside corners. Two rooms with the same square footage can take very different time.

**Example basement:** a 14 by 20 foot room and a 12 by 12 foot room, both with 8 foot walls, board on walls and ceilings.

| Area | Calculation | Square feet |
| --- | --- | --- |
| Room 1 walls | 68 ft perimeter x 8 | 544 |
| Room 1 ceiling | 14 x 20 | 280 |
| Room 2 walls | 48 ft perimeter x 8 | 384 |
| Room 2 ceiling | 12 x 12 | 144 |
| **Total** | | **1,352** |

## Step 2: How many sheets of drywall do you need?

Add waste, divide by the sheet size, round up.

| Sheet | Square feet | Example with 10% waste (1,487 sq ft) |
| --- | --- | --- |
| 4 x 8 | 32 | 46.5, so 47 sheets |
| 4 x 10 | 40 | 37.2, so 38 sheets |
| 4 x 12 | 48 | 31.0, so 31 sheets |

Longer boards mean fewer joints to tape, so finishers like them. But a 12-foot sheet has to get into the room. Walk the route before you order: the stair turn, the hallway, the door. In the example, the basement stair has a tight landing, so the estimate uses 47 sheets of 4 x 8.

Ten percent waste is only an example. A plain box of a room wastes less, and a room full of angles wastes more. Our [material takeoff guide](/blog/material-takeoff) explains how to build a waste number from your own jobs.

## Step 3: How much mud, tape and screws?

Read the coverage on the product you buy. Manufacturers print how many square feet a box or bucket covers, and it changes with the product and the finish level. Then:

1. Compound: board area divided by the coverage for your finish level, rounded up to whole buckets.
2. Tape: count the joints, including inside corners and the wall-to-ceiling line.
3. Corner bead: measure every outside corner, floor to ceiling, plus soffits.
4. Screws: use the spacing your local code or the board manufacturer requires, and buy by the box.

These lines are small next to labor. Get them roughly right, then spend your time on the next step.

## Step 4: Which drywall finish level are you pricing?

The drywall trade uses six finish levels, from 0 to 5. They are described in the Gypsum Association's document GA-214. In plain words:

| Level | What is done | Where it is typically used |
| --- | --- | --- |
| 0 | Board hung, no taping | Temporary work, or finish not decided yet |
| 1 | Tape set in compound | Above ceilings, hidden areas |
| 2 | Tape plus a coat over tape, bead and fasteners | Behind tile, some garages and storage |
| 3 | A further coat | Under heavy texture |
| 4 | Another coat over joints, sanded | Flat paint, light texture |
| 5 | Level 4 plus a skim coat over the whole surface | Gloss paint, strong side light |

Write the level on the estimate, with a sentence the client understands: "Level 4 finish, ready for flat paint. Level 5 skim coat not included." If they have big windows and want a semi-gloss wall, price level 5 as an option before the job starts, not after they see the joints in the evening sun.

Then price the labor in two parts:

- **Hanging:** hours per room, more for ceilings and high walls.
- **Finishing:** hours per coat, plus the return trips while the mud dries. Three short visits cost more than one long day.

Take the hours from your own time records. If you do not have them yet, start with [construction time sheets](/blog/construction-time-sheet-tracking) on the next job, and split hanging from finishing.

## Step 5: Add site costs, overhead and profit

Here is the basement as a complete estimate. Example only: level 4 finish, labor at 55 an hour.

| Line | Calculation | Amount |
| --- | --- | --- |
| Board | 47 sheets x 16 | 752 |
| Compound, tape, bead, screws | lot | 240 |
| Hanging labor | 22 hr x 55 | 1,210 |
| Finishing labor | 34 hr x 55 | 1,870 |
| Masking, sanding cleanup | 6 hr x 55 | 330 |
| Delivery and stocking to basement | lot | 120 |
| Disposal | lot | 90 |
| **Direct cost** | | **4,612** |
| Overhead | 15% of 4,612 | 692 |
| Profit | 10% of 5,304 | 530 |
| **Total** | | **5,834** |

Now the check. 5,834 divided by 1,352 square feet is about 4.32 per square foot. Is that near what your last basement cost you? If your past jobs came out far higher, something is missing. If the number is much lower than your usual price, look at the finishing hours first.

Profit added on top of cost is markup, which is not the same as margin. If you mix them up, you earn less than you planned; [how to calculate job profit margin](/blog/how-to-calculate-job-profit-margin) shows the difference.

## Should you quote drywall per square foot or by the hour?

| Way to price | Good for | Watch out for |
| --- | --- | --- |
| Per square foot of board | Whole rooms, new construction, repeat clients | Small or cut-up rooms, where the average is wrong |
| By the job, built from hours | Remodels, basements, odd shapes | Takes longer to prepare |
| Minimum charge | Patches and small repairs | Say it on the phone, before the visit |

Patches deserve their own thought. A hole the size of a dinner plate still needs a trip for the patch, a trip for the second coat and a trip to sand. A minimum charge covers the visits, not the square footage.

## Drywall estimate checklist

- [ ] Walls and ceilings measured separately
- [ ] Board type by area: standard, moisture-resistant, fire-rated where required
- [ ] Sheet size checked against stairs and doorways
- [ ] Finish level written in words the client understands
- [ ] Texture matching included or excluded
- [ ] Demolition and haul-away of old board
- [ ] Insulation and vapor barrier: yours or someone else's
- [ ] Priming and painting: included or not
- [ ] Heat and dry conditions on site for the mud to cure
- [ ] Who moves furniture and covers floors
- [ ] A line for hidden damage, handled by [change order](/blog/change-order-form-guide)

Fire-rated board, garage separation walls and wet areas are set by your local code. Ask the building department when you are not sure.

## Turn the numbers into an estimate the client can sign

In ContractorDocs, Quick measure in Room mode works out wall and ceiling area and puts the result on the estimate line. Save "hang board, per sq ft" and "level 4 finish, per sq ft" in the price book once, and the next basement starts from your own rates. Send it with an approval link, and the client signs on their phone. If drywall is part of a bigger remodel, the [remodelers page](/for/remodelers) shows how it fits with allowances, change orders and budget tracking. For a single job, the free [estimate generator](/estimate-generator) is enough.

## What this guide does not cover

Commercial metal framing, rated shaft walls, sound assemblies and plaster repair need their own takeoff and often drawings. In older homes, board and joint compound can contain asbestos and paint can contain lead. Follow the testing and safety rules in your state before you cut or sand anything.`,
  faq: [
    {
      q: 'How do you calculate a drywall estimate?',
      a: 'Multiply each room’s perimeter by the wall height, add the ceiling, add waste and divide by the sheet size. Then add finishing materials, hanging labor, finishing labor, delivery and disposal, and finish with overhead and profit.',
    },
    {
      q: 'How many sheets of drywall do I need for a 12x12 room?',
      a: 'With 8 foot walls and a ceiling, a 12 by 12 room has 384 plus 144, or 528 square feet. With 10% waste that is about 581 square feet: 19 sheets of 4 x 8 or 13 sheets of 4 x 12.',
    },
    {
      q: 'Do you subtract doors and windows when estimating drywall?',
      a: 'Usually not for normal doors and windows, because the cut-out becomes waste. Subtract large openings such as garage doors, patio doors and window walls.',
    },
    {
      q: 'What finish level should I quote for painted walls?',
      a: 'Level 4 is common for flat paint and light texture. For gloss paint or strong side light, offer level 5 as a priced option and let the client choose in writing.',
    },
    {
      q: 'How do you price small drywall repairs?',
      a: 'Use a minimum charge that covers the return trips for drying and sanding, plus materials. Say whether texture matching and paint are included. The [labor rate guide](/blog/how-to-set-your-contractor-labor-rate) helps you set the minimum.',
    },
  ],
  cta: {
    heading: 'Send a drywall estimate that spells out the finish',
    text: 'Add board, hanging and finishing as separate lines, state the finish level, and let the client approve it on their phone. Free plan, no credit card.',
    href: '/estimate-generator',
    label: 'Make a drywall estimate',
  },
};

export default post;
