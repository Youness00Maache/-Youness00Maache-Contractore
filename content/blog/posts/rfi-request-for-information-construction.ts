import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'rfi-request-for-information-construction',
  answer:
    'A construction RFI (request for information) is a written question a contractor sends to the architect, engineer or general contractor when the drawings or specs are unclear, missing or in conflict. You ask one specific question, attach a photo or a drawing reference, ask for a reply by a date, and keep the written answer, because it can change the price or the schedule.',
  takeaways: [
    'An RFI asks one specific question about the plans, specs or site conditions, in writing.',
    'Number every RFI, quote the sheet or spec section, attach a photo or sketch, and ask for an answer by a date.',
    'If the answer adds work or delays you, send a change order or a written notice before you proceed.',
    'Never build on a verbal answer to a question that affects cost or code.',
    'Keep a simple RFI log for the job so nothing is left open at closeout.',
  ],
  howTo: {
    name: 'How to write a construction RFI',
    totalTime: 'PT15M',
    steps: [
      { name: 'Check the documents first', text: 'Look through the drawings, specs and addenda to make sure the answer is not already there.' },
      { name: 'Number the RFI and name the project', text: 'Give it the next number in your log, the job name and address, and the date.' },
      { name: 'Ask one specific question', text: 'Quote the sheet number, detail or spec section and write the question so it can be answered in a sentence or a sketch.' },
      { name: 'Attach the evidence', text: 'Add a marked-up photo, a drawing excerpt or a measurement so the reader sees what you see.' },
      { name: 'Say what you need and by when', text: 'State the date you need the answer to keep the schedule, and name who should respond.' },
      { name: 'Log it and follow the answer', text: 'Record the response, check whether it changes cost or time, and send a change order if it does.' },
    ],
  },
  body: `The drawings show a 2x6 wall. The plumber's rough-in sheet needs a 2x8. The framer is standing there with a nail gun, and everyone expects you to decide.

That is what an RFI is for. Instead of guessing, you ask the person who owns the answer, in writing, and you keep the reply. It protects your price, your schedule and your reputation when the question turns out to matter. The examples below are made up, and contract terms differ, so read your own contract for how requests and responses must be handled.

## What is an RFI in construction?

An RFI, or request for information, is a formal written question about the project documents or site conditions. It goes from the party who needs the answer (often you, as contractor or subcontractor) to the party who can give it (the architect, the engineer, the owner's representative or the general contractor).

Typical reasons to send one:

- Two drawings disagree, or a drawing disagrees with the specs
- A dimension, material or detail is missing
- A hidden condition appears after demolition
- A product is no longer available and you need an approved substitute
- A code or inspector requirement seems to conflict with the plans

An RFI is not a complaint, a change order or a request for more money. It is a question. If the answer changes the work, the next document is a [change order](/blog/change-order-form-guide).

## When should you send an RFI, and when should you not?

| Situation | Send an RFI? | Why |
| --- | --- | --- |
| Drawing and spec conflict | Yes | Someone has to decide which governs |
| Missing dimension or finish | Yes | Guessing can mean rework |
| Rotten framing found in demolition | Yes, with photos | It may lead to a change order |
| You want a cheaper material | Ask as a substitution request | It is a proposal, not a clarification |
| The answer is on a sheet you did not read | No | Check first; it wastes everyone's time |
| You want the client to confirm a paint color | Usually no | Ask by message and note it in the daily report |

Rule of thumb: if a wrong guess would cost you real money, tear out finished work or fail an inspection, write it down.

## What should an RFI include?

Use the same layout every time, so people can answer fast.

| Field | Example |
| --- | --- |
| RFI number | RFI-004 |
| Project and address | Harper kitchen remodel, 22 Elm Street |
| Date sent | 2026-12-23 |
| To | Architect or general contractor, named |
| From | You, with phone and email |
| Reference | Sheet A-201, detail 3; spec section on cabinets |
| Question | One clear question |
| Your suggested answer | What you would do if no one objects |
| Attachments | Photo with an arrow, drawing excerpt |
| Response needed by | A real date |
| Cost or schedule impact | Possible, unknown, none |

The "suggested answer" line is the quiet trick. Reviewers are busy, and a reply of "yes, proceed as suggested" is the easiest one to give.

## Example: a filled-in RFI

This is an example only.

> RFI-004, Harper kitchen remodel, 22 Elm Street
> Date: 2026-12-23. Needed by: 2026-12-28.
> To: [Architect name]. From: [Your name and company].
>
> Reference: Sheet A-201, detail 3, and spec section for cabinetry.
> Question: Detail 3 shows the upper cabinets hung at 54 inches to the bottom. The window trim on the same wall ends at 52 inches, so the cabinet would overlap the trim. Which governs, and what height should the uppers be?
> Suggested answer: Hang the uppers at 52 inches to the bottom and scribe to the trim.
> Attachment: Photo of the wall with both heights marked.
> Cost or schedule impact: None expected if answered by 12-28. Cabinet delivery is scheduled for 12-29.

It has a number, a place on the drawings, one question, a proposed answer, a photo and a date. Whoever opens it knows exactly what to do.

## How do you write a good RFI, step by step?

1. **Search the documents first.** Drawings, specs, addenda and earlier RFIs.
2. **Number it and date it.** RFI-001, RFI-002 and so on, one sequence per job.
3. **Ask one question.** If you have three questions, send three RFIs, so each can be answered and closed on its own.
4. **Quote the reference.** Sheet, detail, spec section.
5. **Attach proof.** A photo with an arrow is worth a paragraph. See [job site photos for contractors](/blog/job-site-photos-for-contractors).
6. **Propose an answer and set a date.** Make it easy to say yes.
7. **Send it the way the contract says.** Some projects use a portal, others accept email. Follow the rule, or the RFI may not count.

## What happens after you send it?

Track three things:

- **Who answered, and when.** Put the reply next to the RFI.
- **Whether it changes cost.** If the answer adds material, labor or time, send a price right away. Do not wait for the final invoice to bring it up.
- **Whether it changes the schedule.** If you cannot proceed without the answer, say so in writing and record the delay in your [daily job report](/blog/daily-job-report-template).

If a reply comes by phone, send a short email afterward: "Confirming your call today: use 52 inches for the uppers. Reply if that is wrong." That turns a conversation into a record.

## How should you keep an RFI log?

A simple table does the job:

| RFI | Date | Subject | To | Needed by | Answered | Impact |
| --- | --- | --- | --- | --- | --- | --- |
| 001 | 12-02 | Footing depth at porch | Engineer | 12-05 | 12-04 | None |
| 002 | 12-09 | Window size mismatch | Architect | 12-12 | 12-13 | Change order, 1 week |
| 003 | 12-16 | Rotten joist at bath | Owner | 12-17 | 12-17 | Change order |
| 004 | 12-23 | Upper cabinet height | Architect | 12-28 | Open | Pending |

Review it at the start of every week. At closeout, nothing should still say Open. If an answer adds work, price it with the [estimate generator](/estimate-generator). Our [job closeout checklist](/blog/job-closeout-checklist-for-contractors) has a place for it.

## Checklist before you press send

- [ ] The answer is not already in the drawings, specs or an earlier RFI
- [ ] The RFI has the next number and today's date
- [ ] It asks one question and quotes the sheet or spec section
- [ ] A photo or drawing excerpt is attached
- [ ] Your suggested answer and the date you need the reply are written
- [ ] You sent it the way the contract requires

## Common mistakes to avoid

1. **Asking by text or in passing.** If it is not written where the project can find it, it did not happen.
2. **Bundling questions.** Three questions in one RFI usually get one answer.
3. **Waiting until the crew is idle.** Ask as soon as you see the conflict.
4. **Building on a guess.** Wrong guesses are expensive and hard to charge for.
5. **Forgetting the price.** An answer that adds work is a [change order](/blog/change-order-form-guide), not a favor.
6. **Never closing it.** An open RFI at the end of the job is an argument waiting to happen.

## Use your own paperwork around the RFI

ContractorDocs has no RFI form today. You can keep the log as a table and send the question by email. What it does cover is the paperwork an RFI usually leads to: the [change order](/features#documents) the client signs on their phone, the daily report that records the delay, and the photos kept on the same job. The estimate, the change orders and the invoice then agree with each other. The Free plan is enough to start.

## What this guide does not cover

Large projects with formal contracts often set strict RFI procedures: who may submit, how fast the reviewer must reply, and what counts as a delay claim. Public work has its own rules. Follow your contract first, and ask an attorney before you rely on an RFI to support a claim for extra time or money.`,
  faq: [
    {
      q: 'What does RFI stand for in construction?',
      a: 'RFI stands for request for information. It is a written question about the drawings, specs or site conditions, sent to the person who can answer it, such as the architect or general contractor.',
    },
    {
      q: 'Who sends an RFI?',
      a: 'Usually the contractor or a subcontractor, to the architect, engineer, owner’s representative or general contractor. On a small job it may be sent to the client directly.',
    },
    {
      q: 'How long should an RFI response take?',
      a: 'Your contract may set a response time. If it does not, ask for a specific date based on when the work reaches that point, and say what it affects. A reasonable date is better than "as soon as possible".',
    },
    {
      q: 'Can an RFI lead to a change order?',
      a: 'Yes. If the answer adds work, materials or time compared with your estimate, send a [change order](/blog/change-order-form-guide) with the price before you proceed.',
    },
    {
      q: 'Do I need an RFI on a small residential job?',
      a: 'Not always as a formal form, but the habit helps. A short written question with a photo, answered in an email, gives you the same protection.',
    },
  ],
  cta: {
    heading: 'Turn the answer into a signed change order',
    text: 'When an RFI changes the work, price it and send it for approval on the client’s phone. Free plan, no credit card.',
    href: '/auth/signup',
    label: 'Try ContractorDocs free',
  },
};

export default post;
