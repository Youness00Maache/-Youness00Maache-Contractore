import type { BlogPostContent } from '../types.ts';

const post: BlogPostContent = {
  slug: 'late-fee-on-invoice',
  answer:
    'You can put a late fee on an invoice when the client agreed to it before the work, usually in the signed estimate or contract, and the amount stays within your state’s limits. State it in plain words on every invoice: how much (a flat fee or a percentage per month), when it starts and on what balance.',
  takeaways: [
    'A late fee works when it was agreed in writing before the job; adding one after the fact invites a dispute.',
    'Choose one form: a flat fee, a percentage per month on the unpaid balance, or both, and write it the same way everywhere.',
    'Limits on late fees and interest vary by state and can differ for homeowners and businesses; check before you pick a number.',
    'Put the wording in the contract, on every invoice and in your reminders, with the exact date it starts.',
    'A clear due date and friendly reminders get most invoices paid before a late fee ever matters.',
  ],
  body: `Most contractors think about late fees only after a client is already 40 days late. By then, adding one usually makes things worse: the client did not agree to it, and now there is a second argument on top of the first one.

A late fee does its job when it is boring: agreed at the start, printed on every invoice, calculated the same way every time. This guide covers what a late fee on an invoice can look like, how to calculate it, wording you can adapt, and the cautions that matter. Rules on late fees, interest and notices vary by state and by type of client, and this is general information, not legal advice; ask a local attorney or your state's consumer protection office if you are unsure.

## Can you charge a late fee on an invoice?

In general, a late fee is enforceable when three things are true:

1. **It was agreed in advance.** The signed estimate, proposal or contract says a late fee applies and how much. An invoice alone, sent after the work, is a weak place to introduce new terms.
2. **It is within the law.** Many states limit late charges or interest, some set different limits for consumers (homeowners) than for businesses, and some public and private projects fall under prompt payment laws with their own interest rules.
3. **It is clear.** The client can tell from the invoice exactly when the fee starts and how much it is.

If any of the three is missing, a late fee is more likely to start an argument than to get you paid.

## What kinds of late fees are there?

| Type | How it works | Example wording | Good for |
| --- | --- | --- | --- |
| Flat fee | One fixed amount once the invoice is late | "A $35 late fee applies to invoices unpaid 15 days after the due date." | Small jobs and service calls |
| Percentage per month | A percentage of the unpaid balance for each month it stays unpaid | "Unpaid balances after the due date are charged 1.5% per month." | Larger invoices that may stay open for weeks |
| Flat fee plus percentage | A one-time fee, then a monthly percentage | "A $35 late fee, then 1% per month on the unpaid balance." | Commercial clients with long payment cycles |

The numbers in the table are examples, not recommendations. A percentage per month adds up to a yearly rate (1.5% a month is 18% a year), and that yearly rate is what state limits usually look at.

## How do you calculate a late fee?

Example numbers only. An invoice of $4,000 is due on May 16, and the contract says "1.5% per month on the unpaid balance after the due date, not compounded."

| Date | Unpaid balance | Late fee for the month | Total owed |
| --- | --- | --- | --- |
| May 16 (due) | $4,000 | $0 | $4,000 |
| June 16 | $4,000 | $60 | $4,060 |
| July 16 | $4,000 | $60 | $4,120 |

The fee is calculated on the unpaid invoice balance only, not on earlier fees (that is what "not compounded" means). If the client pays part of the balance, the next month's fee is calculated on what is left: a $1,500 payment on June 20 leaves $2,500, and the July fee becomes $37.50.

For a flat fee, the math is simpler: the invoice is $4,000, the fee is $35 once it is 15 days late, and the total becomes $4,035.

## Late fee wording you can adapt

Use the same wording in all three places, so the client sees it before, during and after the job.

**In the estimate or contract:**

> Payment is due [net 15] from the invoice date. Balances unpaid after the due date are subject to a late charge of [1.5% per month / $35], calculated on the unpaid balance and not compounded, to the extent permitted by law.

**On every invoice (the note at the bottom):**

> Payment due by [date]. As agreed in our signed estimate dated [date], a late charge of [1.5% per month] applies to balances unpaid after the due date.

**In a reminder after the due date:**

> Invoice [number] for $[amount] was due on [date]. As set out in our agreement, a late charge of $[amount] has been added. If payment is already on its way, thank you, and please ignore this note.

For full reminder letters in friendly, firm and final tones, see the [past-due invoice letter templates](/blog/past-due-invoice-letter-templates-for-contractors).

## How much should a late fee be?

There is no single right number. Pick one that:

- Fits under your state's limits for the kind of client (homeowner or business)
- Is large enough that the client notices, but small enough that it does not look like a penalty
- Matches what you will actually enforce: a fee you always waive teaches clients to ignore it

Some contractors use a short grace period (for example 5 or 10 days) before the fee starts, which keeps good clients happy when a check is slow in the mail. Whatever you choose, write the grace period down too.

## When should you waive a late fee?

Waiving can be smart. A long-time client who paid four days late after a bank holiday is worth more than $35. When you waive a fee, say so in writing ("we have waived the late charge this time") so it is clear the term still applies next time. Do not waive it silently and then charge it on the next invoice.

## Why late fees are not your main collection tool

A late fee is a backstop. Invoices get paid on time mostly because of things that happen before the due date:

- A deposit before the work and clear payment stages for larger jobs
- A due date with a real date on it, not only "net 30"
- An easy way to pay, such as a payment link on the invoice
- Reminders at the due date and shortly after

[How contractors get paid faster](/blog/how-contractors-get-paid-faster) covers each of these. What "net 30" means and when to use shorter terms is in [net 30 invoices for contractors](/blog/net-30-invoice-for-contractors). If a client still does not pay, [what to do when a client won't pay](/blog/what-to-do-when-a-client-wont-pay-a-contractor) walks through the next steps.

## Late fee checklist

- [ ] Late fee written in the signed estimate or contract before work starts
- [ ] Amount checked against your state's limits for this type of client
- [ ] One form chosen: flat fee, percentage per month, or both
- [ ] Grace period, if any, written down
- [ ] "Calculated on the unpaid balance, not compounded" stated
- [ ] Same wording printed on every invoice with a real due date
- [ ] Reminders sent at the due date and after
- [ ] Waivers given in writing, never silently

## Late-fee wording in ContractorDocs

During setup, ContractorDocs asks for the note printed on your invoices and has an **Add late-fee wording** button that drops in example wording ("A late fee of 1.5% per month applies to balances unpaid after the due date."), which you can edit on each invoice. Automatic reminders follow up from your own Gmail at the due date and 7 and 14 days later, and stop when the invoice is marked paid. The app prints your terms; it does not calculate a late fee for you, so if one becomes due you add it as its own line. Try the format with the free [invoice generator](/invoice-generator), or let the [AI invoice generator](/ai-invoice-generator) draft an invoice from a few words.

## What this does not cover

Usury limits, consumer credit rules, prompt payment acts and collection laws are state-specific and change. Before you rely on a late fee in a dispute, have the wording checked by someone who knows your state's rules.`,
  faq: [
    {
      q: 'Can I add a late fee to an invoice if it was not in the contract?',
      a: 'It is risky. A late fee is strongest when the client agreed to it before the work, in the signed estimate or contract. Adding a new fee afterward often turns a slow payment into a dispute, and rules vary by state.',
    },
    {
      q: 'What is a normal late fee on an invoice?',
      a: 'Many businesses use a flat fee or a monthly percentage of the unpaid balance, but there is no single standard and state limits differ. Choose an amount within your state’s rules for the type of client and use it consistently.',
    },
    {
      q: 'How do I word a late fee on an invoice?',
      a: 'Say how much, when it starts and on what: "A late charge of 1.5% per month applies to balances unpaid after the due date, as agreed in our signed estimate." Use the same wording as the contract.',
    },
    {
      q: 'Is a late fee the same as interest?',
      a: 'Not always. A flat late fee is a one-time charge; a percentage per month works like interest on the unpaid balance. State laws may treat them differently, so check which rules apply to the wording you use.',
    },
    {
      q: 'Does ContractorDocs add late fees automatically?',
      a: 'No. It prints your late-fee wording on invoices and sends automatic reminders, but if a fee becomes due you add it yourself as a line on the invoice.',
    },
  ],
  cta: {
    heading: 'Invoices with your terms on every page',
    text: 'Set your payment terms and late-fee wording once, send invoices with a pay link and let reminders follow up. Free plan available.',
    href: '/invoice-generator',
    label: 'Try the free invoice generator',
  },
};

export default post;
