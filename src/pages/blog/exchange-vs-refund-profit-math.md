---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Exchange vs Refund: When an Exchange Earns More"
description: "Exchange vs refund, compared with real order math: what an exchange keeps, when a bonus credit pays for itself, and where the gain disappears."
publishedOn: "2026-12-12"
updatedOn: "2026-12-12"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/exchange-vs-refund-profit-math/exchange-vs-refund-hero.svg"
coverImageAlt: "Illustrative order result for a refund compared with an exchange"
faqs:
  - question: "Is store credit the same as an exchange?"
    answer: "No. An exchange sends a chosen replacement now. Store credit is a promise the customer redeems later, or never. Credit keeps cash in the business today, but you still owe goods and shipping when it is spent, so record it as a liability rather than as profit."
  - question: "Should exchanges count in the return rate?"
    answer: "Count them. A parcel still came back and still had to be checked. Report exchanges as their own line beside refunds, so a rising exchange share does not hide a sizing or product-page problem that keeps sending parcels back to you."
---

In the exchange vs refund decision, the exchange usually leaves more money on the order, as long as the price you keep is larger than the cost of making and shipping the replacement. Return postage and inspection often matter less than people expect. You pay them either way.

<figure class="blog-feature-image"><img src="/Blogs/exchange-vs-refund-profit-math/exchange-vs-refund-hero.svg" alt="Illustrative order result for a refund compared with an exchange" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Illustrative example: the refund loses 24.40 on this order, while the exchange finishes 6.60 ahead.</figcaption></figure>

Returns are too common to settle one at a time. In the US, the National Retail Federation reported that retailers [estimated 19.3% of 2025 online sales would be returned](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025). Your figure may be far from that, so measure it first with a [return rate formula by order, unit and revenue](/blog/ecommerce-return-rate-formula).

## One order, two endings

Take an **illustrative example** in US dollars. A customer pays 60 for an item with a landed cost of 22. Shipping it out cost 7, the payment fee was 2, the return label costs you 8, and inspection takes 3. The returned unit goes back into stock, but after some wear and markdowns you expect to recover 17.60 of its cost.

| Order line | Refund | Exchange |
| --- | ---: | ---: |
| Money kept from customer | 0.00 | 60.00 |
| First item, landed cost | -22.00 | -22.00 |
| First delivery and payment fee | -9.00 | -9.00 |
| Return label and inspection | -11.00 | -11.00 |
| Value recovered from returned item | 17.60 | 17.60 |
| Replacement item and delivery | 0.00 | -29.00 |
| **Result on the order** | **-24.40** | **6.60** |

The gap is 31. Look at which rows differ: only two. Everything else cancels, which gives a rule you can run in your head:

**Exchange advantage = price kept − replacement landed cost − replacement delivery − any incentive**

So a high return-label cost does not argue against exchanges, provided you pay the same label on a refund. It argues for fewer returns. Even a returned item you have to throw away leaves the gap at 31, because you lose it on both paths.

Check the payment fee in your own setup. Shopify says that with Shopify Payments, [you don't get credit card fees refunded](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), so a refund gives back the sale while the fee stays spent.

## Where refund or exchange gets close

Cheap items are the weak spot. Delivery is close to a fixed cost, and it can eat most of a small price. These three **illustrative** products use the same rule.

| Price / replacement cost / delivery | Advantage with no incentive | Advantage with a 10 bonus |
| --- | ---: | ---: |
| 20 / 9 / 7 | 4 | -6 |
| 60 / 22 / 7 | 31 | 21 |
| 150 / 55 / 10 | 85 | 75 |

The 20 item can still be exchanged. Just don't pay anyone to do it.

Policy can change the sum too. If return postage is free for exchanges but the customer pays it for refunds, the label no longer cancels. In the first example, that 8 comes out of the gap and leaves 23.

Stock matters as much as price. If the replacement is your last unit in a popular size and another shopper would have bought it at full price, you have moved a sale rather than saved one. Treat the advantage as close to zero until you can restock.

## The bonus credit trap

Many stores offer a little extra to steer people away from a refund. The catch is that customers who would have exchanged for free collect it as well.

In an **illustrative** batch of 100 returns, suppose 20 customers already choose an exchange. You add a 10 bonus, counted at full face value. Each new exchanger now adds 21, while each of the original 20 costs you 10 more than before.

**Extra exchanges needed = existing exchanges × incentive ÷ (advantage − incentive)**

That is 20 × 10 ÷ 21, or 9.5. You need 10 more exchanges per 100 returns just to get ahead. Move from 20 to 30 and you gain 10 in total across all 100. Move to 25 and you lose 95.

Test it on one product group, and record the exchange share before you switch it on. Without that baseline, a bonus always looks like it worked.

## When the replacement comes back

A swap for the wrong size can become a second return. Suppose the second parcel ends in a full refund, with another 8 label, another 3 inspection and another 17.60 recovered.

In the running example, that path finishes 22.40 worse than refunding straight away. Averaged over all exchanges, the advantage becomes:

**31 − (second return rate × 53.40)**

<figure class="blog-feature-image"><img src="/Blogs/exchange-vs-refund-profit-math/second-return-break-even.svg" alt="Illustrative line chart showing exchange advantage falling as second returns rise" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative example: the advantage reaches zero when about 58% of replacements come back for a refund.</figcaption></figure>

At 20% second returns, you still keep 20.32 per exchange. The line crosses zero near 58%. That is a high bar, though a low-priced item with a fit problem starts much closer to it. Fix the cause where you can: better measurements, variant photos and clear fit notes. A [unit economics calculator](/tools/unit-economics) will show how much contribution each product can spare.

One more limit applies. This compares a single order. A refunded customer might buy again next week, which would narrow the gap, and you can only learn that from your own repeat-purchase data.

## Exchange instead of refund: what you can require

You can offer an exchange. Whether you can insist on one is a legal question, and often the answer is no.

In the UK, GOV.UK says you [must offer a refund to customers who cancel within 14 days of receiving the item](https://www.gov.uk/accepting-returns-and-giving-refunds), and must refund them within 14 days of receiving it back. Standard delivery they paid for is included. In the EU, shoppers generally have a [14-day right of withdrawal for online purchases](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm) without giving a reason, with exceptions such as personalised and perishable goods.

Rules in the US, Canada, Australia, India, the Gulf and Southeast Asia are not assessed here, so check each market before writing an exchange-only policy. Handle faulty or wrongly sent items as a separate case everywhere. Safe wording is simple: "Choose a replacement or a refund." Then make the replacement the easier, faster choice.

## Running exchanges in Shopify

Shopify lets you [add exchange items when you create a return](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), and it nets return fees against the new item to work out who owes what. Check these limits before you promise anything:

- Exchange item inventory is not reserved until you process the return.
- Order-level discounts cannot be applied to exchange items, although product discounts can.
- Custom items cannot be added as exchange items.
- Orders with duties cannot take exchange items, which matters for cross-border stores.

Customer requests work a little differently. Shopify's [self-serve returns page](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns) describes shoppers requesting returns and cancellations, with you adding exchange items when you approve. Ask for the preferred size or colour in the return note or your reply, then confirm stock before you say yes.

Set three routing rules for your team:

1. **Offer the swap first** when the reason is size, colour or variant and stock is healthy.
2. **Offer both, with no bonus** when the advantage is small or stock is nearly gone.
3. **Refund promptly** when the customer asks and has that right, or when the item is faulty and they choose money back.

If you also deduct handling costs on some returns, check [when a restocking fee is allowed](/blog/can-you-charge-restocking-fee) before it enters either path. Longer holiday windows change timing as well, so keep your [return window settings by market and product](/blog/shopify-return-window-overrides) current.

## Frequently asked questions

### Is store credit the same as an exchange?

No. An exchange sends a chosen replacement now. Store credit is a promise the customer redeems later, or never. Credit keeps cash in the business today, but you still owe goods and shipping when it is spent, so record it as a liability rather than as profit.

### Should exchanges count in the return rate?

Count them. A parcel still came back and still had to be checked. Report exchanges as their own line beside refunds, so a rising exchange share does not hide a sizing or product-page problem that keeps sending parcels back to you.

<section class="blog-cta">
  <h2>Map your return requests before adding exchange offers</h2>
  <p>MlabsGrowth can map how return reasons, stock checks and approvals move through your team, so routine swaps are handled consistently and exceptions reach a person.</p>
  <p><a href="/services/order-operations">Plan your return and order operations</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- [National Retail Federation, “Consumers Expected to Return Nearly $850 Billion in Merchandise in 2025”](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025), published October 15, 2025; retrieved December 12, 2026.
- [Shopify Help Center, “Refunding orders”](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), retrieved December 12, 2026.
- [GOV.UK, “Accepting returns and giving refunds: the law”](https://www.gov.uk/accepting-returns-and-giving-refunds), retrieved December 12, 2026.
- [Your Europe, “Returns and the right of withdrawal”](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm), last checked by publisher April 28, 2026; retrieved December 12, 2026.
- [Shopify Help Center, “Creating returns and exchanges”](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/creating-returns), retrieved December 12, 2026.
- [Shopify Help Center, “Self-serve returns and cancellations”](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns), retrieved December 12, 2026.
