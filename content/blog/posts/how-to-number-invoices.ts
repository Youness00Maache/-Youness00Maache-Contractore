import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'how-to-number-invoices',
  answer:
    'Number your invoices with a simple, unique sequence that never repeats and never changes, such as 1001, 1002, 1003, or INV-1001. Contractors can add a year or a job code if it helps them search, but the rule is the same: one number per invoice, in order, with no reused numbers and no gaps you cannot explain.',
  takeaways: [
    'Every invoice needs its own unique number, and the numbers should go up in order.',
    'Simple beats clever: a plain sequence like 1001, 1002 is enough for most contractors.',
    'A prefix, year or job code can help you search, but keep the format the same every time.',
    'Never reuse a number. If you must cancel an invoice, void it and issue a new one, or issue a credit note.',
    'Progress invoices on one job can share a job code and still have their own invoice numbers.',
  ],
  body: `A client emails: "Can you resend the invoice from March?" You have three from March, one cancelled, and two named "invoice final". Without a number, you are guessing.

An invoice number is a small thing that saves a lot of time. It lets you and the client point to the same page, helps your bookkeeper match payments, and shows at a glance whether one is missing. This guide shows a few numbering systems that work for contractors, with examples, and the mistakes to avoid. Rules about invoice records can differ by country and state, so ask your accountant if you have special requirements.

## What is an invoice number?

An invoice number is a unique identifier you give each invoice. It appears near the top, next to the date. Good numbers are:

- **Unique.** No two invoices share one.
- **Sequential.** Each new invoice is higher than the last, so the order is easy to see.
- **Consistent.** The format does not change from month to month.
- **Short.** Easy to say on the phone and type into a payment note.

It is different from a PO number, which belongs to the buyer. If a client gives you a purchase order, show both. See [purchase order vs invoice](/blog/purchase-order-vs-invoice).

## How should a contractor number invoices?

Pick one of the systems below and stay with it.

| System | Example | Good for | Watch out for |
| --- | --- | --- | --- |
| Plain sequence | 1001, 1002, 1003 | Most small contractors | No hint of the job or the date |
| Prefix and sequence | INV-1001, INV-1002 | Separating invoices from estimates | Make sure estimates use their own prefix |
| Year and sequence | 2026-014 | Easy yearly reports | Remember to restart on January 1 |
| Job code and sequence | ELM22-01, ELM22-02 | Progress billing on large jobs | Keep a master list so codes stay unique |
| Client code and sequence | HARPER-003 | Repeat clients | Codes must never collide |

A tip from most accounting guides: start above 1, for example at 1001. A first invoice numbered 1 can make a young business look young, and it avoids confusion if you used another system before.

## What should your first invoice number be?

Anything you like, as long as it is unique. If you used paper invoice books or another app before, start after the highest number you ever used. Do not restart at 1 in a new system if old invoices with those numbers still exist.

## Example: a numbering plan for a small contractor

An example with a remodeler who does about 15 jobs a year.

| Document | Format | First number |
| --- | --- | --- |
| Estimates | EST-2001 | EST-2001 |
| Invoices | INV-1001 | INV-1001 |
| Change orders | CO-3001 | CO-3001 |
| Purchase orders | PO-4001 | PO-4001 |

Now a kitchen job with a deposit, a progress bill and a final bill:

| Date | Document | Number | Amount |
| --- | --- | --- | --- |
| 03-02 | Deposit invoice | INV-1042 | 4,000 |
| 03-20 | Progress invoice 1 | INV-1049 | 6,500 |
| 04-05 | Final invoice | INV-1057 | 5,300 |

The numbers are not consecutive on the job, and that is fine: the other invoices between them went to other clients. The job's name and address on each invoice ties them together.

## How do you number progress invoices on one job?

Each bill is still its own invoice with its own number. What helps is a visible link to the job:

1. **Use the job name and address** on every invoice, so they group naturally.
2. **Add a line such as "Progress invoice 2 of 4"** in the description.
3. **Show the contract total, amount billed before and balance** so the client sees where they are.
4. **Keep a job code in the notes** if you have many jobs open at once.

Our guide to [progress billing and the schedule of values](/blog/progress-billing-schedule-of-values-for-contractors) shows how to lay that out.

## What if you make a mistake or need to cancel an invoice?

Never edit a sent invoice quietly or reuse its number. Choose one:

| Situation | What to do |
| --- | --- |
| Typo caught before sending | Fix it, same number |
| Sent with the wrong amount | Void it, issue a new one with the next number, tell the client |
| Client asks for a discount after sending | Issue a credit note or a revised invoice, and keep the original on file |
| Duplicate by accident | Void one and note why |

A short line such as "Replaces invoice INV-1049" prevents the client from paying both. Keep the voided one in your records so the sequence has no unexplained gap.

## Should invoice numbers be in order, and are gaps a problem?

Numbers should go up in order, because that makes missing documents easy to spot. A gap is not illegal by itself in most situations, but you should know why it exists. If INV-1050 is missing, the answer should be "voided, duplicate" in your notes, not a mystery. Some countries have formal rules on numbering for tax invoices, so ask your accountant if that applies to you.

## How do you keep track of numbers if you work from a spreadsheet?

If you are not using software yet, a one-page log is enough. Add a row the moment you create an invoice, before you send it, so the number is taken even if the bill is delayed.

| Number | Date | Client and job | Amount | Status |
| --- | --- | --- | --- | --- |
| INV-1055 | 03-28 | Harper, kitchen | 3,200 | Sent |
| INV-1056 | 03-30 | Lopez, fence repair | 640 | Paid |
| INV-1057 | 04-05 | Harper, kitchen final | 5,300 | Sent |
| INV-1058 | 04-06 | Void, duplicate of 1057 | 0 | Void |

Look at the log once a week. The status column also tells you which invoices are late, and the late ones are the ones to chase. The same habit works with any tool: the number is reserved first, the document is sent second, and nothing gets deleted. The [12 document types](/features#documents) in ContractorDocs follow the same idea, with every document filed on its job.

## Common mistakes to avoid

1. **Using the date as the number.** Two invoices on one day collide.
2. **Using a different format each time.** "Invoice 12", "INV-0012" and "12-A" are hard to search.
3. **Reusing a number** after deleting an invoice.
4. **Putting the client's PO number in the invoice number field.** Keep them separate.
5. **Numbering by hand in a spreadsheet** and forgetting to add one. Automate it if you can.
6. **Giving estimates and invoices the same sequence** without a prefix, which causes confusion.

## Checklist for your invoice numbering

- [ ] One format for all invoices, written down
- [ ] A starting number above 1, higher than any old invoice
- [ ] A different prefix for estimates, change orders and purchase orders
- [ ] A rule for voiding and replacing an invoice
- [ ] The job name and address on every invoice
- [ ] The client's PO number shown separately when there is one

## Keep every number on the job it belongs to

Typing numbers into loose files is how duplicates happen. In ContractorDocs every document has a number, and your estimates, change orders and invoices for a job stay together, so you can follow a job from the first estimate to the last bill. Check the number before you send, and keep to the plan you wrote down. You can try a single invoice in the [invoice generator](/invoice-generator), and see [how to write a construction invoice](/blog/how-to-write-a-construction-invoice) for everything else the page should show.

## What this guide does not cover

Some countries and tax systems require specific invoice number formats, unbroken sequences or tax registration numbers. If you operate across borders or collect sales tax, ask your accountant what applies in your situation.`,
  faq: [
    {
      q: 'How do I start numbering invoices for a new business?',
      a: 'Pick a plain format such as INV-1001 and count up from there. Starting above 1 is common and avoids clashes if you used another system before.',
    },
    {
      q: 'Can I number invoices by client or by job?',
      a: 'Yes. A client or job code works if the format stays the same and no two invoices ever share a number. Many contractors keep one overall sequence and put the job name in the description instead.',
    },
    {
      q: 'Can two invoices have the same number?',
      a: 'No. Each invoice needs its own number so you and the client can refer to it without confusion, and so payments match the right bill.',
    },
    {
      q: 'What do I do with an invoice I need to cancel?',
      a: 'Mark it void, keep it in your records and issue a new invoice with the next number if the work still needs billing. Write "replaces invoice" on the new one so the client does not pay both.',
    },
    {
      q: 'Should estimates and invoices share a number sequence?',
      a: 'It is cleaner to give them different prefixes, such as EST and INV, with separate sequences. That way an estimate number is never mistaken for a bill.',
    },
  ],
  cta: {
    heading: 'Keep every invoice on its job',
    text: 'Build the invoice, send it as a PDF and keep it on the same job as the estimate. Free plan, no credit card.',
    href: '/invoice-generator',
    label: 'Create an invoice',
  },
};

export default post;
