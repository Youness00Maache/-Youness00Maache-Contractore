import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'construction-schedule-template',
  answer:
    'A construction schedule template lists each phase of the job in order with its start date, duration, who does it, what it depends on and the inspection or delivery that must happen first. For a small residential job a one-page table works better than a Gantt chart: build it backwards from the finish date and share it with the client.',
  takeaways: [
    'Small jobs need a table of phases, not project-management software: phase, crew, start, days, depends on, inspection.',
    'Schedule the things you do not control first: inspections, long-lead materials, other trades and the client’s selections.',
    'Add float where the risk is (weather, inspection, delivery), not as one vague week at the end.',
    'Give the client a short version with milestones and decision dates; keep the detailed one for the crew.',
    'Update it when anything moves and tie every schedule change from a change order to the signed change order.',
  ],
  howTo: {
    name: 'How to build a construction schedule for a small job',
    totalTime: 'PT45M',
    steps: [
      { name: 'List the phases in order', text: 'Write every phase from permit to final walkthrough, one line each, in the order the work happens.' },
      { name: 'Add durations from your own jobs', text: 'Give each phase a duration in working days based on past jobs of the same size, not on hope.' },
      { name: 'Mark dependencies and inspections', text: 'For each phase, note what must be finished, inspected or delivered before it can start.' },
      { name: 'Book the outside dates first', text: 'Put inspections, deliveries, other trades and client selection deadlines on the calendar before your own crew days.' },
      { name: 'Work backwards from the finish date', text: 'Start at the promised completion date and place phases backwards to find the real start date and the slack.' },
      { name: 'Share a client version and update it weekly', text: 'Send the client the milestones and decision dates and update the schedule whenever a date moves.' },
    ],
  },
  body: `Ask a small contractor for their schedule and you often get a date in their head and a few notes in a phone. That works until a second job overlaps, the tile is backordered or the client asks, for the third time, when the cabinets go in.

A written construction schedule fixes that without a project manager or expensive software. This post gives you a construction schedule template you can copy into a spreadsheet or a document, a filled-in example for a kitchen remodel, and a simple way to keep it honest when dates move. Durations and dates below are examples only; use the numbers from your own past jobs.

## What should a construction schedule template include?

Seven columns are enough for most residential and light commercial jobs:

| Column | What goes in it | Why it matters |
| --- | --- | --- |
| Phase | Demo, rough plumbing, framing, drywall, finish... | One line per phase keeps it readable |
| Who | Your crew, a sub, the client, the supplier, the inspector | Shows who you are waiting on |
| Start | Planned start date | What the client will hold you to |
| Days | Duration in working days | From your own past jobs |
| Depends on | What must be done, inspected or delivered first | Where delays come from |
| Inspection or delivery | Rough-in inspection, cabinet delivery, countertop template | The dates you do not control |
| Status | Not started, in progress, done, delayed (and why) | Makes the weekly update fast |

Add a "client decision" line wherever the client has to choose something (tile, fixtures, paint colors) and give it a deadline. Late selections are one of the most common reasons a small job slips, and writing the deadline down makes it a shared responsibility.

## Construction schedule template (copy this)

Copy the header row into a spreadsheet and fill in one row per phase.

| Phase | Who | Start | Days | Depends on | Inspection or delivery | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Permit approved | Contractor | | | Signed contract, plans | Permit issued | |
| Client selections due | Client | | | Signed contract | Order long-lead items | |
| Demo and protection | Crew | | | Permit | Dumpster delivery | |
| Rough-in (trades) | Subs | | | Demo | Rough-in inspection | |
| Close-up (insulation, drywall) | Crew or sub | | | Passed rough-in | Insulation inspection where required | |
| Finishes | Crew and subs | | | Drywall done, materials on site | Cabinet or fixture delivery | |
| Final connections | Subs | | | Finishes | Final inspection | |
| Punch list and walkthrough | Crew and client | | | Final inspection | Client sign-off | |

Not every job has every row, and some jobs need more (exterior work needs weather days, roofing needs a dry window, concrete needs cure time). The structure stays the same.

## What does a filled-in schedule look like? (kitchen remodel example)

Example only: a mid-size kitchen remodel, cabinets and countertops replaced, no walls moved. Working days, Monday to Friday.

| Phase | Who | Start | Days | Depends on | Inspection or delivery |
| --- | --- | --- | --- | --- | --- |
| Selections due | Client | Mar 2 | 5 | Signed contract | Cabinets ordered Mar 9 |
| Demo and protection | Crew | Apr 6 | 2 | Cabinets confirmed for Apr 20 | Dumpster Apr 6 |
| Rough plumbing and electrical | Subs | Apr 8 | 3 | Demo | Rough-in inspection Apr 13 |
| Drywall patch and paint | Crew | Apr 14 | 4 | Passed rough-in | |
| Cabinet install | Crew | Apr 20 | 3 | Cabinet delivery Apr 20 | |
| Countertop template and install | Supplier | Apr 23 | 7 | Cabinets set | Install about 5 working days after template |
| Backsplash tile | Sub | May 4 | 2 | Countertops in | |
| Final connections | Subs | May 6 | 2 | Tile done | Final inspection May 8 |
| Punch list and walkthrough | Crew and client | May 11 | 2 | Final inspection | Client sign-off |

Two things to notice. The cabinet order date, not the demo date, sets the whole job: demo was placed so the kitchen is out of service for the shortest time. And the countertop gap is visible to everyone, so nobody wonders why the crew is gone for a week.

## How do you build the schedule backwards from the finish date?

Building forwards from "we can start Monday" is how jobs end up with a kitchen torn out and cabinets six weeks away. Build it backwards instead:

1. Start from the completion date you will promise (or the date the client needs).
2. Place the final inspection and walkthrough, then each phase before it, using your real durations.
3. Put every outside date on the calendar: lead times from suppliers, inspection booking times in your area, other trades' availability.
4. See where the start date lands. If it is in the past, the promised date is not realistic: say so now, not in week five.
5. Add float where the risk is: a day after an inspection, a few days on a long-lead delivery, weather days for exterior work.

Then confirm the start date only once long-lead items have a confirmed delivery date.

## What is a two-week look-ahead, and do small contractors need one?

A look-ahead is a short slice of the schedule: only the next two or three weeks, in more detail than the full plan. It lists which crew is on which job each day, which deliveries are confirmed, which inspections are booked and what the client still has to decide. Larger builders run one every week; a small contractor with two or three jobs at once benefits just as much, because overlaps between jobs show up there first.

Keep it simple: every Friday, copy the next two weeks of rows from each active job into one list sorted by date. If two jobs need the same crew on the same day, or a delivery is still unconfirmed for Monday, you see it before the week starts instead of on the morning it goes wrong. Ten minutes a week is enough.

## Should you share the schedule with the client?

Yes, but a shorter version. The client needs milestones (start, rough-in done, cabinets in, completion), their own decision deadlines and the days the house will be without water, power or a kitchen. They do not need every sub's arrival time, which will move.

Put the milestones and selection deadlines in the proposal they sign. The [construction proposal template](/blog/construction-proposal-template) has a timeline section for this, and a [construction payment schedule](/blog/construction-payment-schedule-template) can tie each payment to the same milestones, so the client pays when a visible stage is finished.

## What do you do when the schedule slips?

Every schedule slips somewhere. What matters is that the reason is written down when it happens:

- [ ] Update the status column the same day and note the cause (late delivery, failed inspection, weather, client decision).
- [ ] Tell the client the new milestone dates in writing, not only on the phone.
- [ ] If the client added work, write a [change order](/blog/change-order-form-guide) that states the added days, not just the added price.
- [ ] Record weather and delay days in your [daily job report](/blog/daily-job-report-template) so you have proof later.
- [ ] Re-check everything downstream: one late inspection can move three trades.

## Can ContractorDocs make a construction schedule?

Honestly: not a Gantt chart. ContractorDocs has a job calendar that shows job dates and deadlines with an assigned worker, and a pipeline board for where each job stands. It has no dispatch board, route planning or dependency-linked Gantt schedule. For a small job, many contractors keep the phase table above in a spreadsheet and use ContractorDocs for the paperwork that drives it: the signed estimate with the timeline in its proposal section, change orders that record added days and daily reports that record delays. See the [features overview](/features) for what is included, or start on the [free plan](/auth/signup).

## What this template does not cover

It is not a critical path schedule for a large commercial project, where the owner's specifications usually set the format, and it does not handle resource levelling across many crews. Contract deadlines, delay clauses and liquidated damages are legal terms: rules vary by state and contract, and this is not legal advice.`,
  faq: [
    {
      q: 'What is the simplest construction schedule template?',
      a: 'A table with one row per phase and seven columns: phase, who, start, days, depends on, inspection or delivery, and status. It fits on one page for most residential jobs.',
    },
    {
      q: 'Do I need a Gantt chart for a small job?',
      a: 'Usually not. A Gantt chart helps when many trades overlap on a long project. For a remodel or repair, a dated phase table that you update weekly is easier to read and to keep current.',
    },
    {
      q: 'How much float should a construction schedule have?',
      a: 'There is no fixed rule. Put float where the risk is (after inspections, on long-lead deliveries, on weather-dependent work) based on what has slipped on your own past jobs, instead of one buffer at the end.',
    },
    {
      q: 'Should the schedule be part of the contract?',
      a: 'The milestones and completion date usually appear in the proposal or contract the client signs. Keep the detailed crew schedule separate so you can adjust it. How deadlines are enforced depends on your state and contract, so this is not legal advice.',
    },
    {
      q: 'How do change orders affect the schedule?',
      a: 'Every change order should state the days it adds, not only the price. Our [change order guide](/blog/change-order-form-guide) shows where to write that.',
    },
  ],
  cta: {
    heading: 'Keep the paperwork that drives your schedule in one place',
    text: 'Signed estimates with a timeline, change orders that record added days, daily reports and a job calendar. Start on the free plan.',
    href: '/auth/signup',
    label: 'Try ContractorDocs free',
  },
};

export default post;
