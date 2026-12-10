---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Convert COD Orders to Prepaid on Shopify: A Break-Even Guide"
description: "Convert COD orders to prepaid on Shopify without overpaying: three routes, a break-even incentive formula, a worked example and a timing rule."
publishedOn: "2026-12-10"
updatedOn: "2026-12-10"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/convert-cod-to-prepaid-shopify/cod-to-prepaid-hero.svg"
coverImageAlt: "Cash on delivery order converting to a prepaid order through a capped incentive"
---

You can convert COD orders to prepaid on Shopify, but not with a built-in setting. You need an app or a custom checkout function, and the real decision is how much to pay customers to switch. That number has a ceiling, and it is lower than most prepaid discounts on the market.

<figure class="blog-feature-image"><img src="/Blogs/convert-cod-to-prepaid-shopify/cod-to-prepaid-hero.svg" alt="Cash on delivery order converting to a prepaid order through a capped incentive" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>An incentive only makes sense up to the cost the switch removes.</figcaption></figure>

This is operational guidance, not legal advice. All dollar figures below are illustrative examples, not benchmarks.

## What Shopify does and doesn't do natively

Shopify does not let you discount by payment method. A Shopify staff reply in a [Shopify Community thread on prepaid discounts](https://community.shopify.com/t/how-can-i-provide-discounts-on-prepaid-orders/59559) said in 2021 that discounts can't be restricted to one gateway and suggested a fee on the COD option instead. A reply posted in May 2026 on the same thread says payment-method discounts still need an app-based setup.

A second [community thread on discounts for online payment](https://community.shopify.com/t/how-do-i-give-discount-to-people-who-pay-online-initiated-of-cash-on-delivery/205568) shows the pattern merchants settle on. Create a discount code, then use an app to hide the COD option whenever that code is applied. Two apps are named in the replies for this.

Developers have a related tool. Shopify's [payment customization function reference](https://shopify.dev/docs/api/functions/latest/payment-customization) says a function can rename, reorder or hide payment methods at checkout, for example by cart total or customer country. The same page notes that the function input doesn't include the discount codes a buyer entered. Its workaround is a metafield on the discount. Check the page for plan limits before you plan a custom build.

## Three routes to convert COD orders to prepaid

Every method falls into one of three groups. They differ in when the customer is asked.

1. **Checkout nudge.** Show a prepaid price or a COD fee at checkout. The customer decides before the order exists.
2. **Hide COD under conditions.** Remove cash on delivery for a discount code, a risky cart or a risky region. Some buyers pay online. Others leave.
3. **Post-order conversion.** The customer places a COD order, then receives a payment link with an offer. If they pay, the order becomes prepaid.

Razorpay's [documentation for converting COD orders to prepaid](https://razorpay.com/docs/payments/magic-checkout/order-settings/prepay-cod/) describes the third route for Shopify stores in India. A WhatsApp message carries the payment link and a discount, and if the link expires, the order stays COD. That page is specific to its own product and to +91 mobile numbers, so treat it as one working example, not a universal method.

The first route is covered in the [guide to Shopify cash on delivery fees](/blog/shopify-cash-on-delivery-fee). The rest of this post is about routes two and three, where the incentive comes from a budget you have to calculate.

## The break-even incentive

An incentive is worth paying only if it costs less than the cost the switch removes. So the first number you need is the expected cost of a COD order against a prepaid one.

For each payment type, add up the expected cost of a failed delivery and any handling charge:

> Expected cost per order = refusal rate × cost of one refused parcel + handling or gateway fee

The cost of a refused parcel is outbound shipping, return shipping and repacking. The [RTO cost guide](/blog/rto-cost-guide) walks through that sum in detail.

### A worked example

Use a $40 order (about £32 or ₹3,300). All inputs are illustrative.

| Input | COD | Prepaid |
|---|---|---|
| Refusal rate | 20% | 3% |
| Cost of one refused parcel | $11 | $11 |
| Handling or gateway fee | $1.00 | $0.80 (2% of $40) |
| **Expected cost per order** | **$3.20** | **$1.13** |

The $11 refused-parcel cost is $5 out, $5 back and $1 for repacking. The saving from moving one order from COD to prepaid is $3.20 minus $1.13, or $2.07. That is 5.2% of the order value, and it is the most you can give away on a converted order without losing money.

Now a catch. Say 100 orders arrive, 70 as COD and 30 prepaid, and an offer moves 15 COD buyers to prepaid.

- **Post-order offer, sent only to COD buyers.** Only the 15 converters get the incentive. Each can be given up to $2.07.
- **Blanket checkout discount, for every prepaid order.** After the shift there are 45 prepaid orders, all discounted. The $31.05 saved (15 × $2.07) is spread across 45 orders, so the break-even discount is $0.69, or 1.7%.

<figure class="blog-feature-image"><img src="/Blogs/convert-cod-to-prepaid-shopify/breakeven-incentive-chart.svg" alt="Bar chart comparing the break-even incentive of a blanket discount and a post-order offer" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative: the same saving supports a three times larger offer when only COD buyers receive it.</figcaption></figure>

A blanket discount pays customers who would have prepaid anyway. A targeted offer doesn't. That one difference changes the ceiling by a factor of three in this example.

## Choosing between a blanket discount and a targeted offer

Run your own inputs through the formula before you choose. The [RTO simulator](/tools/rto-simulator) can model the refusal-rate side, and the [unit economics calculator](/tools/unit-economics) helps with margin.

| Question | Blanket checkout discount | Post-order offer |
|---|---|---|
| Who gets the incentive | Every prepaid buyer | Only COD buyers who convert |
| Break-even size in the example | $0.69 | $2.07 |
| Lost-sale risk | Higher if COD is hidden at checkout | Lower, the order already exists |
| Setup | App or custom function | Messaging tool plus payment link |
| Works if you have no phone number | Yes | Depends on the channel |

If your COD share is high and your prepaid share is already healthy, the blanket discount is the weaker choice. If most buyers pay online anyway, the gap narrows.

## Set the window before dispatch

A conversion offer after the parcel ships creates a mess: a prepaid order, a COD order, and a courier already carrying one of them. Razorpay's page recommends setting the link's validity shorter than your shipping time, and its window options run from 15 minutes to 72 hours. That advice applies to any tool.

Work backward from your dispatch time. If orders ship in 24 hours, a 12 to 18 hour window leaves a safety gap. Then cancel or update the COD order when payment lands, so nobody ships twice.

If you already confirm COD orders by phone, combine the two. The [AI calling for COD confirmation post](/blog/ai-calling-cod-confirmation) covers confirmation calls, and the same call can carry the payment link.

## What differs by country

COD is common in India, the Middle East and parts of Southeast Asia, and rare in the US, UK, Canada and Australia. In the markets where it is rare, the saving may be too small to justify tooling. The Razorpay flow is India-only. Payment links in other markets run through local wallets and bank transfers.

Rules on payment fees differ. A discount for paying online is not the same as a surcharge for paying by cash, but regulators and platforms can treat framing differently. Check local rules before you launch, and see the fee rules in the [COD fee guide](/blog/shopify-cash-on-delivery-fee).

## Four ways this goes wrong

- **Hiding COD for everyone.** You lose buyers who will only pay on delivery. Test on one segment first.
- **Discount codes leaking.** A "PREPAID" code that works in any cart can be shared. Limit it by cart or customer.
- **Counting the order twice.** A converted order may show as a new order with the old one cancelled. Reconcile so revenue isn't doubled.
- **Judging by conversion rate alone.** A high conversion share with a large incentive can still lose money. Track cost per order, not just the percentage that switched.

If you want COD confirmation and conversion run for you, MlabsGrowth sets this up under [order operations](/services/order-operations).

<section class="blog-cta">
  <h2>Price your COD-to-prepaid offer from real numbers</h2>
  <p>MlabsGrowth would work out your break-even incentive from your refusal rates and shipping costs, then set up confirmation and payment-link follow-up so the offer goes out before dispatch.</p>
  <p><a href="/services/order-operations">See COD confirmation and order automation</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- Shopify Community, [How can I provide discounts on prepaid orders?](https://community.shopify.com/t/how-can-i-provide-discounts-on-prepaid-orders/59559), thread started August 2021, retrieved 2026-12-10.
- Shopify Community, [How do I give discount to people who pay online instead of cash on delivery](https://community.shopify.com/t/how-do-i-give-discount-to-people-who-pay-online-initiated-of-cash-on-delivery/205568), thread started April 2023, retrieved 2026-12-10.
- Shopify developer documentation, [Payment customization function API](https://shopify.dev/docs/api/functions/latest/payment-customization), retrieved 2026-12-10.
- Razorpay docs, [Convert COD Orders to Prepaid](https://razorpay.com/docs/payments/magic-checkout/order-settings/prepay-cod/), no date shown, retrieved 2026-12-10.
