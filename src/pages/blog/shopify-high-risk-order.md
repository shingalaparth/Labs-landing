---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Shopify High Risk Order: Fulfill, Verify or Cancel?"
description: "Got a Shopify high risk order? Use a break-even rule and a worked loss calculation to decide whether to fulfill, verify or cancel before anything ships."
publishedOn: "2026-12-03"
updatedOn: "2026-12-14"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/shopify-high-risk-order/high-risk-order-decision-hero.svg"
coverImageAlt: "Three paths for a flagged Shopify order: fulfill, verify first, or cancel and restock"
faqs:
  - question: "How do I test Shopify fraud analysis without a real order?"
    answer: "Place test orders with the email addresses Shopify reserves for this. shopify.test.high@shopify.com creates a high-risk recommendation, shopify.test.medium@shopify.com a medium one and shopify.test.low@shopify.com a low one. Use them to check that your Flow workflow tags, holds or cancels each level the way you expect before a real flagged order arrives."
  - question: "Do I get the chargeback fee back if I win the dispute?"
    answer: "Shopify's chargeback response page says the fee is returned to you if you win, while its chargeback overview says Shopify might refund the fee depending on your country or region. Check the rule for your Shopify Payments country before you count on it, and budget the full fee as a loss in your break-even calculation."
---

A Shopify high risk order is a warning, not a verdict. Ship it when the margin you would lose by cancelling is larger than the loss you expect if it turns out to be fraud; verify it when the answer is close; cancel it when you cannot verify and the potential loss is large. The rest of this page turns that into a number you can check in two minutes.

<figure class="blog-feature-image"><img src="/Blogs/shopify-high-risk-order/high-risk-order-decision-hero.svg" alt="Three paths for a flagged Shopify order: fulfill, verify first, or cancel and restock" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Every flagged order ends on one of three paths. The order value and margin decide which one is safe.</figcaption></figure>

Most merchants get this wrong in one of two ways. Some cancel every flag and quietly refund good customers. Others ship everything because "the payment went through". Both are expensive.

## What a Shopify high risk order flag means

Shopify's [fraud analysis documentation](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis) says that for eligible online credit card orders, the recommendation shows whether an order has a low, medium or high risk of a chargeback due to fraud. Medium and high orders get a warning symbol next to the order number on the Orders page.

Two details matter more than the colour of the badge.

First, the recommendation is a level, not a probability. Shopify does not tell you "this order has a 40% chance of being fraud". You still have to make the call.

Second, the individual indicators are context, not the score. The same page says individual indicators and group headings do not represent the order's overall risk level, and advises against deciding from one indicator or from the number of indicators. A single "billing address does not match" line is not a reason to cancel on its own. Read it alongside the Address Verification System (AVS) and CVV results the page also lists.

For a high-risk order, Shopify lists three options: attempt to verify it, cancel it, or refund it. Which one is right depends on money, not instinct.

## The break-even rule for flagged orders

Shipping a fraudulent order and cancelling a genuine one both cost money. They just cost different amounts.

- **If you ship and it is fraud:** the cardholder disputes the charge, the money goes back, and you lose the product, the shipping and the chargeback fee.
- **If you cancel and it was genuine:** you lose the contribution margin on that order, plus whatever that customer would have spent later.

Set the two against each other and you get a break-even fraud likelihood:

**Break-even = margin on the order ÷ (margin on the order + loss if it is fraud)**

If your honest estimate of the fraud chance is below that number, shipping is the cheaper bet. Above it, cancelling is cheaper. Near it, verify before you decide. Verification exists to move your estimate one way or the other.

You will never know the exact fraud chance. That is fine. The point of the rule is to show how much doubt each order can tolerate, which differs wildly between products.

## Worked example: two flagged orders

This is an illustrative example. The chargeback fee uses Shopify's published US figure of $15 from its [chargeback response page](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process); swap in your own country's fee and your own costs.

| | Order A: skincare bundle | Order B: wireless headphones |
|---|---|---|
| Order value | $80 / £64 / ₹6,600 | $400 / £320 / ₹33,000 |
| Product cost | $28 | $320 |
| Shipping and packing | $8 | $10 |
| Margin if genuine | $22 | $40 |
| Loss if fraud (product + shipping + $15 fee) | $51 | $345 |
| Break-even fraud likelihood | 22 ÷ 73 = 30% | 40 ÷ 385 = 10% |

Order A can tolerate a lot of doubt. Unless the evidence points strongly to fraud, shipping it is the cheaper bet, and a short verification message is enough when you are unsure.

Order B is a different animal. Easy-to-resell electronics with thin margins break even at roughly one chance in ten. A high-risk flag on that order should mean "do not ship until verified", and an unverified order should be cancelled.

The same badge, two opposite actions. That is why a blanket rule fails. Run your own numbers with the [unit economics calculator](/tools/unit-economics) so you know each product's margin before a flag appears.

<figure class="blog-feature-image"><img src="/Blogs/shopify-high-risk-order/high-risk-order-flow.svg" alt="Flowchart for a flagged Shopify order from risk level to margin check, verification and final fulfill or cancel decision" width="1600" height="900" loading="lazy" decoding="async"><figcaption>The decision flow: low risk ships, medium and high risk go through the break-even check, and close calls get verified before anything leaves the warehouse.</figcaption></figure>

## How to verify a flagged order before you ship

Verification should be quick and should not depend on anything the fraudster controls. A short sequence works:

1. **Read the AVS and CVV results.** A full address match and a correct CVV lower your estimate. A mismatch on both raises it.
2. **Compare the details that should agree.** Billing and shipping country, the email domain, the phone number's country code, and whether the shipping address is a parcel forwarder.
3. **Check the customer's history.** A returning customer with past delivered and undisputed orders is a very different case from a first-time buyer placing three orders in ten minutes.
4. **Contact the customer through the details on the order.** Ask them to confirm what they ordered and the delivery address. A genuine buyer usually answers fast. Do not switch to a new email or phone number the "customer" suggests mid-conversation.
5. **Write down what you checked.** If a chargeback arrives anyway, notes and records feed your response. Shopify's chargeback process page gives you limited time, usually 7 to 21 days, to build that response.

Stop as soon as the estimate is clearly above or below your break-even line. Low-margin, high-value orders deserve every step. An $80 order with a matching AVS and a returning customer does not.

## Automate the hold with Shopify Flow

Manual review fails at volume, and it fails worst during sales. Shopify's [high-risk order Flow guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/shopify-flow) describes two templates worth starting from. One captures payment for low and medium-risk orders and avoids capturing payment for high-risk orders. The other cancels high-risk orders, restocks the items, tags the order and customer, and sends an internal email.

Two setup details from that guide prevent silent failures. Capture workflows do not work if automatic capture is turned on, so switch to manual capture first. And use the "Order risk analyzed" trigger rather than "Order created", because the risk result may not exist when the order is first created.

A practical setup combines both ideas with the break-even rule. Auto-cancel only where the loss is large and verification is impractical, such as high-risk orders above a value you set. Tag everything else for a same-day review queue. The cancel template is blunt; use it for the orders where being blunt is cheap.

## Cash on delivery orders get no fraud score

Shopify's fraud analysis works with online credit card orders that Shopify can verify, and the page lists orders that get no recommendation at all, including test orders, free orders, orders paid entirely with a gift card, Point of Sale and B2B orders. Cash on delivery is a manual payment method, so there is no card to score.

That does not make COD safe. The risk simply changes shape: instead of a chargeback, you face a refused parcel and a return trip. The breakdown of [return-to-origin costs](/blog/rto-cost-guide) shows how fast that adds up, and the [COD confirmation workflow with WhatsApp and AI calls](/blog/ai-calling-cod-confirmation) covers how to confirm an order before it ships. The break-even rule still applies; the loss side is the shipping both ways plus handling, not a chargeback fee.

## What changes by country

The decision logic is the same everywhere. The inputs are not.

| Factor | What differs | Where to check |
|---|---|---|
| Chargeback fee | Shopify lists $15 USD in the United States, £10 GBP in the United Kingdom, €15 EUR in Germany, $15 CAD or $15 USD in Canada and $25 AUD in Australia | Shopify's chargeback response page, fee table |
| Card authentication | Shopify's [fraud prevention page](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud) says stores on Shopify Payments located in a PSD2 region automatically use a 3D Secure checkout flow, used when the card-issuing bank requires it | Your payment provider's settings |
| Payment mix | In COD-heavy markets such as India, the Middle East and parts of Southeast Asia, a large share of orders carry no fraud score | Your order export, split by payment method |
| Fees on refunds | The same fraud prevention page says third-party processors' transaction fees aren't returned to you when you issue a refund | Your processor's fee terms |

If the customer completed 3D Secure, keep that record. Shopify's chargeback process page lists 3D Secure authentication as evidence to provide in a response.

## When cancelling is the right call

Cancel without much debate when three things line up: the order is high risk, the potential loss is well above the margin, and the customer does not respond to verification within your shipping window. A 2022 reply in the [Shopify Community thread on unverifiable high-risk orders](https://community.shopify.com/t/should-i-decline-a-high-risk-fraudulent-order/113023) leans the same way, encouraging merchants to lean toward safety and refund an order they cannot verify.

Also cancel early, not after dispatch. Once the parcel is moving, your only defence is the chargeback response, and you are working against a deadline. If a dispute does arrive, check [whether you can refund a chargeback](/blog/can-you-refund-a-chargeback) before you touch the refund button.

Then look for patterns. Several high-risk orders from one email domain, many small failed attempts or a sudden spike overnight point to a wider attack rather than one bad customer, and the [Shopify payment pending guide](/blog/shopify-payment-pending) helps separate a real payment from a failed attempt that only shows as a bank authorization.

## Frequently asked questions

### How do I test Shopify fraud analysis without a real order?

Place test orders with the email addresses Shopify reserves for this. shopify.test.high@shopify.com creates a high-risk recommendation, shopify.test.medium@shopify.com a medium one and shopify.test.low@shopify.com a low one. Use them to check that your Flow workflow tags, holds or cancels each level the way you expect before a real flagged order arrives.

### Do I get the chargeback fee back if I win the dispute?

Shopify's chargeback response page says the fee is returned to you if you win, while its [chargebacks overview](https://help.shopify.com/en/manual/payments/chargebacks) says Shopify might refund the fee depending on your country or region. Check the rule for your Shopify Payments country before you count on it, and budget the full fee as a loss in your break-even calculation.

<section class="blog-cta">
  <h2>Turn fraud flags into a written review rule</h2>
  <p>MlabsGrowth can set break-even thresholds per product, build the Flow holds and tags, and add a verification step that runs before the courier pickup, so flagged and COD orders get a decision instead of a guess.</p>
  <p><a href="/services/order-operations">Set up order review and confirmation workflows</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- [Shopify Help Center, *Reviewing orders with fraud analysis*](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis), retrieved 2026-12-03; no publication date shown.
- [Shopify Help Center, *Managing high-risk orders with Shopify Flow*](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/shopify-flow), retrieved 2026-12-03; no publication date shown.
- [Shopify Help Center, *Responding to chargebacks and inquiries*](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process), retrieved 2026-12-03; no publication date shown.
- [Shopify Help Center, *Chargebacks and inquiries*](https://help.shopify.com/en/manual/payments/chargebacks), retrieved 2026-12-03; no publication date shown.
- [Shopify Help Center, *Preventing fraud*](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud), retrieved 2026-12-03; no publication date shown.
- [Shopify Community, *Should I decline a high risk fraudulent order?*](https://community.shopify.com/t/should-i-decline-a-high-risk-fraudulent-order/113023), retrieved 2026-12-03.
