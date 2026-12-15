import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-estimate-a-fence-job',
  answer:
    'A fence estimate starts with the linear footage, the post spacing and the gates: from those three you count posts, rails, pickets or panels and concrete. Then add labor from your own crew-days, tear-out, equipment, overhead and profit, and check the total against a price per linear foot instead of starting from one.',
  takeaways: [
    'Measure every run, corner, end and gate on site; the post count comes from the layout, not from the total footage alone.',
    'Gates are their own line: heavier posts, a gate kit and more labor than the same width of fence.',
    'Ground conditions change everything: rock, roots, slope and a long carry belong in the labor line.',
    'Tear-out and haul-away of the old fence is real work and a real cost; price it separately.',
    'Use a price per linear foot as a check on the finished estimate, never as the estimate itself.',
  ],
  howTo: {
    name: 'How to estimate a fence job',
    totalTime: 'PT1H',
    steps: [
      { name: 'Walk and measure the fence line', text: 'Measure every run, mark corners, ends and gates, and note slope, obstacles, the old fence and access.' },
      { name: 'Count posts and sections', text: 'Divide each run by your post spacing, round up to whole sections and add one post per run plus gate posts.' },
      { name: 'Take off rails, infill and concrete', text: 'Count rails per section, pickets or panels with waste, concrete per post, and the fasteners.' },
      { name: 'Price gates on their own lines', text: 'Add a gate kit, hinges, latch and the heavier gate posts for each gate.' },
      { name: 'Add labor, tear-out and equipment', text: 'Build labor from your own crew-days and add tear-out, haul-away and equipment rental.' },
      { name: 'Add overhead and profit, then check per foot', text: 'Add overhead and profit as separate lines and divide the total by the footage as a sanity check.' },
    ],
  },
  body: `The question on the phone is almost always "what do you charge per foot?" You can give a range, but a fence that runs straight across a flat yard and a fence that climbs a slope, turns four corners and has a double drive gate are not the same job, even at the same length.

This guide builds a fence estimate the way you build the fence: layout, posts, rails and infill, gates, then labor. Every price below is an example only. Lumber, vinyl and metal prices change often and differ by area, so use your supplier's current numbers and your own labor records. Fence height limits, setbacks, permits and pool-barrier rules are set by your city, county or HOA, and this is not legal advice.

## What goes into a fence estimate?

Six groups of lines, in this order:

| Group | What it covers | How you count it |
| --- | --- | --- |
| Posts | Line, corner, end and gate posts | From the layout sketch and post spacing |
| Rails or stringers | Horizontal members between posts | Rails per section times sections |
| Infill | Pickets, boards, panels, mesh or pickets for metal | Linear feet of fence divided by coverage, plus waste |
| Footings | Concrete, gravel or driven anchors | Per post, by hole size and depth |
| Gates | Gate kit or built gate, hinges, latch, drop rod | One line per gate |
| Labor and site | Crew-days, tear-out, haul-away, equipment | From your own past jobs |

Then overhead and profit on top. If you work through a written takeoff like this, the price per foot falls out at the end, and you can see why it differs from job to job.

## Step 1: Walk and measure the fence line

On the site visit, measure and write down:

- Every straight run separately, with its length
- Corners, ends (where the fence stops at a house or another fence) and gate openings, with widths
- Fence style, height and material the client wants
- Slope: does the fence step down or follow the ground (racked)?
- Obstacles: trees, roots, rock, sprinkler lines, a buried drain
- The old fence: is it coming out, and who hauls it away?
- Access: can you get a machine or an auger to the line, or is it hand digging?

Ask the client to confirm where the property line is. You are not a surveyor; if the line is in doubt, the client should have it marked before you set a single post. Before any digging, a utility locate request through the local one-call service (811 in the US) is the normal first step.

In ContractorDocs, the Measure button next to an estimate line ([documents](/features#documents)) adds up the lengths of several runs and a waste percentage and puts the total straight on the line.

## Step 2: How do you count fence posts?

For each straight run:

1. Divide the run length by your post spacing (often 6 or 8 feet for wood; panel width for vinyl or metal).
2. Round up to whole sections.
3. Posts for that run = sections plus one.

Where two runs meet at a corner, they share the corner post, so subtract one for each shared corner. Each gate opening needs its own two gate posts, which are often heavier or set deeper than line posts. Count from the sketch rather than from the total footage: a fence with many short runs needs more posts per foot than one long run.

## Step 3: Take off rails, infill and concrete

- **Rails:** rails per section (two or three is common for a privacy fence, depending on height and style) times the number of sections.
- **Pickets or boards:** fence length in inches divided by the board width (plus any gap) gives the count. Add waste for cuts and bad boards. Shadowbox and board-on-board styles need roughly twice the boards of a single row.
- **Panels:** for vinyl, metal or pre-built wood panels, the number of sections is the number of panels; check whether a short end section needs a panel cut down.
- **Concrete:** bags per post depend on hole size and depth, which depend on post size, fence height, frost depth and soil. Use your own standard hole and the bag yield printed on the bag.
- **Fasteners:** nails or screws for pickets, rail brackets, post caps.

## Step 4: Price gates on their own lines

A 4-foot walk gate takes more time than 4 feet of fence: the gate posts must be plumb and solid, the gate has to be built or adjusted, and the hardware has to be set so it closes and latches. A double drive gate takes more still, plus a drop rod or cane bolt. Put every gate on its own estimate line with its posts, kit and hardware so the client sees the cost and can choose a simpler gate.

## Step 5: Add labor, tear-out and equipment

Labor is the line that decides your profit. Use crew-days from fences you have already built, then adjust:

- Up for rock, roots, clay, slope, a long carry from the truck, hand digging, stepped sections and tight spaces
- Up for tear-out of the old fence, including pulling old posts set in concrete
- Down a little for long straight runs on clear, flat ground

Multiply crew-days by the loaded daily cost of your crew (wages plus payroll costs). If you have not worked that number out, [how to set your contractor labor rate](/blog/how-to-set-your-contractor-labor-rate) has the formula. Add equipment rental (an auger or a post driver) and the dump fees or haul-away for the old fence.

## Example: a 150-foot wood privacy fence

Example numbers only, for a 6-foot wood privacy fence, 150 feet in total with one 4-foot walk gate, an old fence to tear out, and normal soil. Posts at 8-foot spacing, three rails per section. Replace every figure with your own.

| Line | Quantity (example) | Amount (example) |
| --- | --- | --- |
| Posts, including 2 gate posts | 22 | $616 |
| Rails | 57 | $684 |
| Pickets, 5.5-inch boards, 5% waste | 335 | $1,340 |
| Concrete, 2 bags per post | 44 bags | $308 |
| Walk gate kit and hardware | 1 | $180 |
| Fasteners and post caps | lot | $120 |
| Labor, crew of two | 3 days | $2,400 |
| Auger rental | 1 day | $150 |
| Tear-out and haul-away of the old fence | 150 ft | $450 |
| Direct cost | | $6,248 |
| Overhead at 15% | | $937 |
| Profit at 12% on cost plus overhead | | $862 |
| Estimate total | | $8,047 |

The picket count: 146 feet of fence (150 minus the gate) is 1,752 inches, divided by 5.5 inches is about 319 boards, plus 5% waste is 335. The total works out to about $54 per linear foot. That number is useful as a check: if a similar fence last month came out much higher or lower, look for the line you missed. It is not a price to quote on the next job without doing the takeoff.

## What should the estimate say besides the price?

Fence disputes are usually about the line, the look or the yard afterwards. Write these into the estimate:

- Who confirmed the property line and how (survey, pins, the client's own statement)
- Which side faces out (the finished side usually faces the neighbor, but some HOAs and cities have rules on it)
- Height, style, material and stain or sealer: included or not
- What happens if you hit rock, a buried slab or an unmarked private line: priced as extra work and approved first through a [change order](/blog/change-order-form-guide)
- Permit or HOA approval: who applies and who pays
- Cleanup: spoil from the post holes, old fence material, lawn damage along the line

[How to write a scope of work](/blog/how-to-write-a-construction-scope-of-work) shows how to phrase inclusions and exclusions so they are clear to the client.

## Fence estimate checklist

- [ ] Every run measured, with corners, ends and gate openings marked
- [ ] Property line confirmed by the client; utility locate requested before digging
- [ ] Posts counted per run from the post spacing, shared corners subtracted, gate posts added
- [ ] Rails, pickets or panels and concrete counted, with waste
- [ ] Each gate on its own line with posts, kit and hardware
- [ ] Labor from your own crew-days, adjusted for soil, slope and access
- [ ] Tear-out, haul-away and equipment rental priced
- [ ] Overhead and profit added as separate lines
- [ ] Price per linear foot checked against similar past jobs
- [ ] Permit, HOA, finished side, stain and cleanup written down

## Sending the fence estimate

Group the lines into materials, gates, labor and site work so the client can see where the money goes, and offer options where it helps: pressure-treated pine, cedar and vinyl make a natural set of three, as in [good, better, best pricing](/blog/good-better-best-pricing-for-contractors). With ContractorDocs you can build the estimate on your phone in the yard, save your usual fence lines in the price book and send a link the client can approve and sign without an account. The [estimate generator](/estimate-generator) is a quick, free way to try the format, and fence and outdoor crews can see the trade setup on the [landscapers page](/for/landscapers).

## What this does not cover

Post depth, footing size, wind loads, pool-barrier rules, height limits and setbacks are set by local codes and HOA rules. Check them for every job; this guide is about pricing the work, not about designing the fence.`,
  faq: [
    {
      q: 'How do you calculate how many fence posts you need?',
      a: 'For each straight run, divide the length by the post spacing, round up to whole sections and add one post. Subtract one for each corner shared by two runs, and add two gate posts for every gate opening.',
    },
    {
      q: 'Should I quote a fence per linear foot?',
      a: 'A per-foot range is fine on the phone. The real estimate should come from a takeoff of posts, rails, infill, gates and your labor, because slope, soil, gates and tear-out change the cost per foot a lot.',
    },
    {
      q: 'How do I price tearing out an old fence?',
      a: 'As its own line: the crew time to take it down and pull the old posts (slower when they are set in concrete), plus dump fees or haul-away. Base the time on old fences you have already removed.',
    },
    {
      q: 'What do fence estimates usually forget?',
      a: 'Gate posts and gate hardware, concrete, fasteners and post caps, the auger rental, tear-out and haul-away, and a rule for rock or buried obstacles found while digging.',
    },
    {
      q: 'Who is responsible for finding the property line?',
      a: 'The property owner. Ask the client to confirm the line, by survey or marked pins if there is any doubt, and write in the estimate how it was confirmed. Rules and practice vary by state and city.',
    },
  ],
  cta: {
    heading: 'Turn your fence takeoff into a signed estimate',
    text: 'Measure the runs, price posts, gates and labor on your phone and let the client sign from a link. Free plan available.',
    href: '/estimate-generator',
    label: 'Try the free estimate generator',
  },
};

export default post;
