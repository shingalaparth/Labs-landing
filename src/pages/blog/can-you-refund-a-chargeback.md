---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Can You Refund a Chargeback? Refund or Fight"
description: "Can you refund a chargeback once it opens? Usually not. See when to refund first, when to fight, and the break-even math behind each choice."
publishedOn: "2026-12-14"
updatedOn: "2026-12-14"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/can-you-refund-a-chargeback/refund-or-fight-hero.svg"
coverImageAlt: "Three stages of a card dispute and whether a refund is still possible"
faqs:
  - question: "Does a partial refund stop a chargeback?"
    answer: "Do not count on it. Shopify says a full chargeback can still follow a partial refund made during an inquiry, and Stripe says a partial refund does not prevent escalation. If you agreed a partial amount with the customer, keep that agreement in writing for your response."
  - question: "How long does a customer have to file a chargeback?"
    answer: "Stripe's documentation says card disputes are usually filed within 120 days of payment, and that network rules can allow more time. For a future service or event, the window generally starts on the service date instead. Keep delivery records at least that long."
---

Can you refund a chargeback? Not once it is open: both Shopify Payments and Stripe block a separate refund, because the disputed money is already being handled by the banks. Before a chargeback exists, during a complaint or an inquiry, a full refund is still possible and is sometimes the cheapest way out.

<figure class="blog-feature-image"><img src="/Blogs/can-you-refund-a-chargeback/refund-or-fight-hero.svg" alt="Three stages of a card dispute and whether a refund is still possible" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>The stage of the dispute decides what you can still do with the money.</figcaption></figure>

The hard part is knowing which stage you are in. Then it is arithmetic.

## Name the stage before you touch the money

Open the order and read the dispute status. An inquiry and a chargeback look similar in a notification email, but they behave differently. [Shopify's chargeback response documentation](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process) says a chargeback withdraws the disputed amount and fee immediately, while no money is taken during an inquiry.

| Stage | Where the money is | Can you refund? | Your next move |
| --- | --- | --- | --- |
| Customer complaint, no dispute | With you | Yes | Fix the problem or refund what is owed |
| Inquiry | With you | Yes | Refund in full if the claim is fair, otherwise send evidence |
| Chargeback open | Withdrawn | No | Submit evidence or accept |
| Fully refunded, then charged back | Check the payout | Already done | Send proof of the refund |

Inquiries deserve a second look. Shopify's resolution page says a full refund means the cardholder can't start a chargeback, yet its admin guide calls refunding an inquiry possible but not recommended. Read those together: refund when the customer's reason holds up, and answer with evidence when it does not.

## Can you refund a chargeback after it has started?

No. Shopify's [admin guide to managing chargebacks](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin) states that you can't refund a chargeback after the process has started, and [Stripe's description of the dispute process](https://docs.stripe.com/disputes/how-disputes-work) says you can't issue a separate refund while a dispute is open.

Sometimes the customer writes to say sorry, it was a mistake, please just refund me. Slow down. Shopify's [instructions for resolving a chargeback](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback) say the cardholder must drop the dispute first, that cancellation can take 30 to 90 days, and that you can refund once it is resolved if that was the agreement. Ask for a withdrawal letter on official bank letterhead. Then submit evidence anyway, including that letter, because a promise in an email does not close the case.

The same rule applies to gift cards, bank transfers and other side payments. You might be tempted to "make it right" outside the card system while the dispute runs. If the bank then rules for the customer, they could be paid twice.

### What if you already refunded?

Shopify says you can't accept a chargeback on a payment that was fully refunded before the chargeback opened, since that would send the money back a second time. The refund evidence is included in the response automatically. Check it anyway, add the refund date and your customer messages, and then confirm in your payout report that the order only went out once. A [sales to bank deposit reconciliation](/blog/shopify-payout-reconciliation) will show a double deduction that the order page can hide.

## The break-even rule for refunding early

Suppose the customer is unhappy, you believe you are in the right, and you expect a dispute if you say no. Is it cheaper to refund now?

Take an **illustrative example**: a $100 order, Shopify's published US chargeback fee of [$15 per chargeback](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process), and $10 of staff time to build a response. Shopify returns the amount and the fee if you win.

- Refunding now costs 100.
- Refusing, then fighting a chargeback, costs 10 in time, plus 115 whenever you lose.

The two options are equal when your chance of winning is about 22%, because 25 divided by 115 is 0.217.

| Your chance of winning | Expected cost if they dispute and you fight | Cheaper choice |
| ---: | ---: | --- |
| 10% | 113.50 | Refund now |
| 30% | 90.50 | Hold your position |
| 60% | 56.00 | Hold your position |

Three things push the answer back toward refunding. First, a customer who is owed the money should simply get it; no calculation applies. Second, processors may keep some of the original fees on a refund, so check yours. Third, a dispute marks your account even when you win: [Stripe's guidance on measuring disputes](https://docs.stripe.com/disputes/measuring) says all disputes count towards your dispute rate, win or lose, and that dispute activity above 0.75% is recognized as excessive across the card processing industry.

One thing pushes the other way. Many threats never turn into disputes. If only half of these customers would really file, halve the expected cost in the table.

Put your own order value and margin into the [unit economics calculator](/tools/unit-economics) to see how many clean orders one lost dispute wipes out.

## When fighting is worth the hour

After a chargeback opens, the refund question is gone and the fee has been taken. Your only choice is whether the evidence is worth assembling. Using the same illustrative figures, a response that costs 10 and can recover 115 pays for itself when the chance of winning is above roughly 9%.

That is a low bar. It is still a bar.

<figure class="blog-feature-image"><img src="/Blogs/can-you-refund-a-chargeback/refund-or-fight-flow.svg" alt="Decision flow for refunding, fighting or accepting a disputed card payment" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Work from the top: stage first, then whether the money is owed, then whether you can prove your case.</figcaption></figure>

Accept the chargeback when the customer is right, or when you hold nothing that answers the stated reason. Fight when you can match the reason with a record:

1. **Not received:** carrier tracking, delivery confirmation and the address the customer entered. Start with the [steps for a parcel marked delivered but not received](/blog/shopify-delivered-not-received).
2. **Fraud or unrecognized:** verification results, earlier orders from the same customer and any messages about this one. Your [review process for high risk orders](/blog/shopify-high-risk-order) should already save these.
3. **Not as described:** the product page as it looked at purchase, photos, and your replacement or return offer.
4. **Refund not processed:** the refund record, or your return policy and proof that nothing came back.

Watch the clock. Shopify says you usually have 7 to 21 days to respond and no further evidence can be added after the due date. The bank's review can then take up to 75 days, so book the money as gone until the result arrives.

## Cash on delivery, other processors and other countries

A cash on delivery order has no card payment to reverse. Your risk there is a refused parcel, plus whatever refund you agree for goods already paid for in cash.

Fees differ by market. Shopify's table lists $15 in the United States, £10 in the United Kingdom, €15 in Germany and $25 AUD in Australia. Other processors set their own fees and deadlines: Stripe, for instance, deducts any applicable dispute fee when the dispute opens and points merchants to their pricing or contract for the amount. PayPal, buy now pay later providers and local gateways in India, the Middle East or Southeast Asia have their own dispute rules, so read them before assuming the card logic carries over. Consumer law can also give a buyer a refund right regardless of what a processor permits.

## Write the rule down before the next one arrives

A one-page policy beats a debate at 9 p.m. Record who reads new disputes each day, the refund limit that person can approve on a complaint, the evidence saved for every shipment, and the win chance below which you refund early. Review it after ten cases, using your own results in place of the illustrative numbers above.

## Frequently asked questions

### Does a partial refund stop a chargeback?

Do not count on it. Shopify says a full chargeback can still follow a partial refund made during an inquiry, and Stripe says a partial refund does not prevent escalation. If you agreed a partial amount with the customer, keep that agreement in writing for your response.

### How long does a customer have to file a chargeback?

Stripe's documentation says card disputes are usually filed within 120 days of payment, and that network rules can allow more time. For a future service or event, the window generally starts on the service date instead. Keep delivery records at least that long.

<section class="blog-cta">
  <h2>Catch the complaint before it becomes a dispute</h2>
  <p>MlabsGrowth can set up order follow-up so delivery problems and refund requests reach a named person early, with the tracking and messages already attached.</p>
  <p><a href="/services/order-operations">See how order operations support works</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- [Shopify Help Center: Responding to chargebacks and inquiries](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process), no date shown, checked 2026-12-14.
- [Shopify Help Center: Managing chargebacks in the Shopify admin](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin), no date shown, checked 2026-12-14.
- [Shopify Help Center: Resolving a chargeback or inquiry](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback), no date shown, checked 2026-12-14.
- [Stripe Docs: How disputes work](https://docs.stripe.com/disputes/how-disputes-work), no date shown, checked 2026-12-14.
- [Stripe Docs: Measuring disputes](https://docs.stripe.com/disputes/measuring), no date shown, checked 2026-12-14.
