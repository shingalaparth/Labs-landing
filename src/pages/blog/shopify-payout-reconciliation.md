---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Shopify Payout Reconciliation: Sales vs Bank Deposit"
description: "Shopify payout reconciliation with a worked example: trace the gap between your sales report and bank deposit to fees, refunds, holds, timing and gateways."
publishedOn: "2026-12-08"
updatedOn: "2026-12-08"
category: "Ecommerce profit & finance"
author: "Mehul"
coverImage: "/Blogs/shopify-payout-reconciliation/payout-vs-sales-hero.svg"
coverImageAlt: "Sales report total and smaller bank deposit joined by four labelled gap buckets"
faqs:
  - question: "Should I record the bank deposit as my sales revenue?"
    answer: "No. A deposit is a net transfer after deductions, so booking it as revenue hides both your real sales and your fees. Many bookkeepers post sales and costs separately through a payment clearing account. Ask your accountant how tax, refunds and reserves should be treated where you file."
  - question: "My payout says Deposited. Why is nothing in the bank?"
    answer: "Deposited means the money has been sent, not that your bank has posted it. Wait a few business days, then give your bank the bank reference, payout date, amount and currency. If the status shows Failed instead, fix the bank details through the prompt in your Shopify admin."
---

Your Shopify payout is smaller than your sales report because the two count different things. Sales reports count orders; a payout moves what is left in one payment processor's balance after fees, refunds, disputes and holds. Shopify payout reconciliation means walking from one number to the other, line by line, until nothing is unexplained.

<figure class="blog-feature-image"><img src="/Blogs/shopify-payout-reconciliation/payout-vs-sales-hero.svg" alt="Sales report total and smaller bank deposit joined by four labelled gap buckets" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Every part of the gap belongs somewhere. Name the bucket before you call it missing.</figcaption></figure>

## Four places the difference can go

Sort each line of the gap into one of four buckets. It stops the usual panic, where timing differences and real costs get added together as if both were lost money.

| Bucket | What it means | Typical lines | Will you see it later? |
| --- | --- | --- | --- |
| Elsewhere | Paid through a different route | PayPal, other gateways, cash on delivery | Yes, in that provider's records |
| Later | Captured but not yet paid out | Recent card orders | Yes, in a coming payout |
| Held | Kept back for now | Reserves, risk holds | Usually, in part or in full |
| Gone | A cost or a reversal | Fees, refunds, lost disputes | No |

Only the last bucket reduces your profit. The other three affect cash.

Start with what the sales figure includes. Shopify's [sales report definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) say total sales includes taxes, shipping charges and fees, and that the reports count pending, unpaid and canceled orders while leaving test orders out. An unpaid cash order can sit in your sales number for days with no money behind it.

## Pull these three records first

Do not reconcile from the dashboard tiles. Collect records you can add up.

1. **The sales report** for your chosen dates, with total sales and sales reversals shown.
2. **The transaction export for one payout.** Shopify's [payout troubleshooting page](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/lower-or-missing-payouts) says the CSV carries Amount, Fee and Net columns.
3. **Statements from every other money route:** PayPal, a second card gateway, and your courier's cash remittance.

For a month-end view, add the [Shopify Payments activity report](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payouts-activity-report) under Finance, then Documents. Shopify says it is not a revenue statement, and it leaves out Shopify billing fees and third-party payment processors. Use the single payout export to prove one bank deposit and the activity report to prove a period.

## A worked Shopify payout reconciliation

The numbers below are an illustrative example in any currency. They are not real store data. One week of sales shows 10,000, while the payout you are checking is 6,295.

### Bridge one: sales report to card charges

| Line | Amount | Running total | Bucket |
| --- | --- | --- | --- |
| Total sales in the report | 10,000 | 10,000 | Start |
| Add back sales reversals the report already removed | +400 | 10,400 | Shown again below |
| Orders paid through PayPal or another gateway | −1,500 | 8,900 | Elsewhere |
| Cash on delivery orders not yet collected | −1,200 | 7,700 | Elsewhere |
| Card payments from this week, due in a later payout | −900 | 6,800 | Later |
| Card payments from last week, included in this payout | +600 | 7,400 | Timing |

The charges inside this payout should therefore total 7,400. Check that against the export before going further. If it does not match, the problem is in your order list, not in the deductions.

The add-back assumes all 400 of reversals were card refunds. A canceled unpaid order is also a reversal, and it never touches the processor, so leave that one netted off.

### Bridge two: card charges to bank deposit

| Line | Amount | Running total | Bucket |
| --- | --- | --- | --- |
| Charges in this payout | 7,400 | 7,400 | Start |
| Processing fees | −220 | 7,180 | Gone |
| Refunds | −400 | 6,780 | Gone |
| Chargeback (100) and its fee (15) | −115 | 6,665 | Gone, unless you win |
| Reserve withheld | −370 | 6,295 | Held |

The difference between 10,000 and 6,295 is 3,705. Yet fees, refunds and the dispute add up to just 735. Most of that scary gap is money in another place, another week or a reserve.

<figure class="blog-feature-image"><img src="/Blogs/shopify-payout-reconciliation/payout-bridge-chart.svg" alt="Chart splitting an illustrative payout gap into elsewhere, timing, held and cost amounts" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative figures: a 3,705 gap, of which 735 is cost or reversal.</figcaption></figure>

That 735 is the part to feed into your margin. Put it beside product cost, shipping and ad spend in the [ecommerce unit economics calculator](/tools/unit-economics) to see what an order really leaves behind.

## Traps that leave an unexplained gap

**Dates that do not line up.** Shopify's [payout timing page](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payout-timing) says capture time is recorded in UTC, Friday to Sunday payments go out together, and minimum settlement is 2 business days in Australia, 3 in the US, UK, Canada and Germany, 4 in Singapore and 5 in Japan and the UAE. A calendar week of sales will rarely equal a calendar week of deposits.

**One word hiding several deductions.** According to Shopify's [payout details documentation](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details), chargeback fees, Capital repayments and Shopify Protect credits all appear as `adjustment` in the CSV file. Match each one by date and amount on the Payouts page. The same page lists a Bill Payment type, which means a Shopify bill was paid out of your sales balance.

**Refunds from older orders.** Shopify's [refunds page](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds) says a refund comes out of your next available payout and the original card processing fee is not reimbursed. So a refund for last month's order lowers this week's deposit. If a customer says the money never arrived, follow the [pending refund checks](/blog/shopify-refund-pending) instead of refunding twice.

**Currency conversion.** Selling in one currency and being paid in another adds a fee and an exchange rate. Since April 6, 2026, Shopify [calculates the conversion fee on the gross order amount](https://help.shopify.com/en/manual/payments/shopify-payments/store-currency/currency-conversion-calculation), so a spreadsheet built before then may be slightly off.

**Negative balances.** When refunds exceed incoming sales, Shopify's refunds page says stores in the US, UK, Canada, Australia, New Zealand and much of Europe can be debited from their bank account, while other countries have the shortfall taken from later payouts. Search your bank statement for debits as well as deposits.

## When the numbers still do not match

Set one rule: the residual must be zero, not "close enough". A small leftover often hides two larger errors that nearly cancel.

Work in this order. First, recheck the date range and payout currency. Second, tick every charge in the export against an order number. Third, list charges with no order and orders marked paid with no charge. An order stuck as unpaid may need the [payment pending decision steps](/blog/shopify-payment-pending). Last, send Shopify Support the payout ID, the bank reference and the exact lines you cannot explain. A short list of five rows gets further than "my money is missing".

## Cash on delivery and markets without Shopify Payments

Shopify Payments is available only in [its supported countries](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries), and India, for one, is not on that list. The same two-bridge method still works with your own provider's settlement report.

As one India example, Razorpay's [reconciliation documentation](https://razorpay.com/docs/payments/settlements/reconciliation.md) shows a ₹1,000 payment, less ₹100 in refunds, a ₹20 fee and ₹3.60 GST on that fee, settling at ₹876.40. Match each settlement to the bank using its UTR number.

Cash on delivery needs its own bridge. Start with orders dispatched, remove refused and returned parcels, then compare what remains with the courier's remittance, including its charges. Anything delivered but not remitted gets a name and a follow-up date. A repeatable [order operations workflow](/services/order-operations) can keep that list current instead of rebuilding it at month end.

How often should you do all this? Check each payout export while volume is low enough to read it. After that, match totals daily and investigate exceptions, then close the period with the activity report.

## Frequently asked questions

### Should I record the bank deposit as my sales revenue?

No. A deposit is a net transfer after deductions, so booking it as revenue hides both your real sales and your fees. Many bookkeepers post sales and costs separately through a payment clearing account. Ask your accountant how tax, refunds and reserves should be treated where you file.

### My payout says Deposited. Why is nothing in the bank?

Deposited means the money has been sent, not that your bank has posted it. Wait a few business days, then give your bank the bank reference, payout date, amount and currency. If the status shows Failed instead, fix the bank details through the prompt in your Shopify admin.

<section class="blog-cta">
  <h2>Turn your payout checks into a routine</h2>
  <p>MlabsGrowth can map your gateways, courier remittances, refund events and exception owners into one matching workflow, so unexplained lines surface while they are still easy to trace.</p>
  <p><a href="/services/order-operations">Set up order and settlement follow-up automation</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- [Shopify Help Center, *Sales reports*](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *Troubleshooting lower or missing Shopify Payments payouts*](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/lower-or-missing-payouts), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *Shopify Payments activity report*](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payouts-activity-report), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *How Shopify Payments payout timing works*](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payout-timing), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *Viewing and exporting Shopify Payments payout details*](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *Shopify Payments refunds*](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds), retrieved 2026-12-08; no publication date shown.
- [Shopify Help Center, *Currency conversion fee calculation for Shopify Payments orders*](https://help.shopify.com/en/manual/payments/shopify-payments/store-currency/currency-conversion-calculation), retrieved 2026-12-08; change dated 2026-04-06.
- [Shopify Help Center, *Supported countries for Shopify Payments*](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries), retrieved 2026-12-08; no publication date shown.
- [Razorpay Docs, *Reconcile Orders, Payments, Refunds and Settlements*](https://razorpay.com/docs/payments/settlements/reconciliation.md), retrieved 2026-12-08; no publication date shown.
