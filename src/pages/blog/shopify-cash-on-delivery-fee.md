---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Shopify Cash on Delivery Fee: 4 Methods and the Math"
description: "Add a Shopify cash on delivery fee the right way: compare four methods, work out a break-even fee from your own costs, and check EU, UK and India rules."
publishedOn: "2026-12-09"
updatedOn: "2026-12-10"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/shopify-cash-on-delivery-fee/cod-fee-decision-hero.svg"
coverImageAlt: "Cash on delivery fee decision moving through cost, method and disclosure checks"
faqs:
  - question: "Does Shopify charge a transaction fee on cash on delivery orders?"
    answer: "Shopify's help page on manual payment methods says you aren't charged third-party transaction fees for manual payments, and cash on delivery is one of the manual methods it lists. Your courier may still bill a cash-handling charge for collecting the money, so check the courier rate card. That charge, not a Shopify fee, is usually what a COD fee is meant to recover."
  - question: "Can a COD fee be a percentage of the order value?"
    answer: "Shopify's flat shipping rates can change by order-amount bands, so a stepped fee is possible without an app. A true percentage normally needs an app that calculates it. Before choosing, check how your courier bills cash collection. If the courier charges a fixed amount per parcel, a percentage fee will overcharge large orders, which is hard to defend under cost-based rules."
---

A Shopify cash on delivery fee is possible, but not as a native setting. Shopify lets you offer cash on delivery (COD) as a manual payment method, and the charge itself has to come from a shipping rate, an app, or your prices. The better question is how big the fee should be, and the honest answer is usually smaller than merchants expect.

<figure class="blog-feature-image"><img src="/Blogs/shopify-cash-on-delivery-fee/cod-fee-decision-hero.svg" alt="Cash on delivery fee decision moving through cost, method and disclosure checks" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Price the fee from cost first, then pick the method, then check how it is shown.</figcaption></figure>

This is operational guidance, not legal advice. Fee rules differ by country, and the section on rules below covers only the markets named in it.

## What a Shopify cash on delivery fee can and can't be

Start with what Shopify documents. Its help page on [manual payment methods](https://help.shopify.com/en/manual/payments/manual-payments) lists cash on delivery among the common manual payments, says those orders are marked as unpaid until you mark them paid, and says you aren't charged third-party transaction fees for them. The page describes a name, additional details and payment instructions for each method. It describes no fee field.

Developers hit the same wall. Shopify's developer documentation on [payment customization functions](https://shopify.dev/docs/apps/build/checkout/payments/create-payments-function) says they can hide, reorder and rename the payment options shown at checkout. Its own example hides a method named Cash on Delivery when the cart total is above 100. Adding a charge is not on that list.

So a COD fee always travels inside something else: a shipping rate, a line item added by an app, or the product price. Each carrier has a different weakness.

One note for US stores. The same Shopify help page says a store based in the United States whose sales tax is managed by Shopify can't accept manual payments until tax is set to self-directed.

## Four ways to charge for COD, compared

| Method | How the buyer sees it | Main weakness |
| --- | --- | --- |
| COD shipping rate | A delivery option with the fee included | Buyer can pick a different rate and still pay cash unless COD is tied to that rate |
| Fee app | Usually a separate line or an adjusted shipping rate | Behaviour varies by app; some show the fee late |
| Higher prices, no fee | Nothing extra | Prepaid buyers subsidise COD buyers |
| Prepaid discount, no fee | A saving for paying online | Costs margin on orders that would have been prepaid anyway |

### A COD shipping rate

This is the no-app route. Shopify's guide to [setting up shipping zones and rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) lets you add a flat-rate shipping option with any name, and that name is displayed to customers at checkout. Create a second option, call it something plain like "Cash on delivery (includes handling)", and price it at your standard rate plus the fee.

The failure mode is obvious once you test it. A buyer chooses the cheaper standard rate, then selects cash on delivery at the payment step. To close that gap, the COD payment option has to appear only when the COD rate was chosen. Check whether your COD method's settings let you restrict it by shipping method. If they don't, you need a payment customization that hides it.

The fee also lands in shipping revenue. Your reports won't separate it, and a shipping refund will hand it back.

### A fee app

The Shopify App Store has a long list of COD fee apps. Some add the fee as its own order line; others rewrite the shipping rate. Read each listing for how the fee appears, then place a test order yourself. Merchants in the Shopify Community have reported fees that showed up only after the order was placed, which is the worst possible outcome for trust and, in some markets, for compliance.

Test three things before going live: the fee is visible before the buyer commits, it disappears when the buyer switches to card, and it survives a discount code.

### No fee at all

Raising prices slightly, or [rewarding prepaid orders instead](/blog/convert-cod-to-prepaid-shopify), avoids the checkout friction entirely. A third option removes COD where it loses money: Shopify's function example hides it above a cart value. Any of these can beat a fee. The math decides.

## How much should the fee be?

Price the fee from the extra cost of a COD order compared with a prepaid one. Three numbers matter:

- **Courier cash handling:** what your courier bills per delivered COD parcel.
- **Extra failed deliveries:** the gap between your COD and prepaid refusal rates, multiplied by the direct cost of one failed delivery (forward freight, return freight, packaging).
- **Card fees avoided:** the processing fee you don't pay because the buyer paid cash.

```text
Break-even fee = (cash handling on delivered orders
                  + extra failed deliveries x cost per failure
                  - card fees avoided on delivered orders)
                 / delivered COD orders
```

The fee is divided by delivered orders because refused parcels never pay it.

### A worked example

These figures are an illustrative example in US dollars, not benchmarks. Replace every one with your own, in your own currency.

Take 100 COD orders. Assume 15% are refused against 3% for prepaid, a failed delivery costs $8, the courier bills $1.50 per delivered COD parcel, and a prepaid order would have cost $1.20 in card processing.

| Line | Working | Amount |
| --- | --- | --- |
| Delivered COD orders | 100 x 85% | 85 |
| Courier cash handling | 85 x $1.50 | $127.50 |
| Extra failed deliveries | (15 - 3) x $8 | $96.00 |
| Card fees avoided | 85 x $1.20 | -$102.00 |
| Net extra cost | 127.50 + 96.00 - 102.00 | $121.50 |
| Break-even fee | $121.50 / 85 | $1.43 |

<figure class="blog-feature-image"><img src="/Blogs/shopify-cash-on-delivery-fee/cod-fee-break-even-example.svg" alt="Illustrative break-even chart showing courier handling and failed delivery costs offset by avoided card fees" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative example: avoided card fees cancel most of the courier's cash-handling charge.</figcaption></figure>

About $1.43. Not $5. The avoided card fee does most of the damage to the case for a large fee, and many fee calculations leave it out. If your result is near zero or negative, COD is not costing you more than prepaid, and a fee is a pricing choice, not cost recovery.

For your own failure cost, the [RTO cost guide](/blog/rto-cost-guide) explains how to build the per-parcel figure, and the [RTO cost calculator](/tools/rto-simulator) runs the COD and prepaid split for you.

## The fee only pays if few buyers walk away

A fee changes behaviour. Some COD buyers switch to card, which is a win. Some leave.

Continue the illustration. Say a delivered order earns $12 of contribution and a refused one loses $8. Each COD order placed is then worth 85% x $12 minus 15% x $8, or $9.00. A $1.50 fee collects $1.275 per remaining order placed, because only 85% deliver. Setting the fee income against the lost orders:

```text
1.275 x (100 - lost) = 9.00 x lost
lost = 12.4
```

If the fee drives away more than about 12 of every 100 COD buyers, the store ends up worse off than with no fee. That threshold moves with your margin: the more each order earns, the fewer buyers you can afford to lose.

There is an offsetting effect that this sum ignores. A fee may filter out low-commitment orders, so refusals could fall among those who stay. Don't assume it. Measure it by running the fee for a fixed period and comparing refusal rate, COD share and total delivered orders with the period before. Order confirmation attacks the same problem without a charge, and the post on [AI calling for COD confirmation](/blog/ai-calling-cod-confirmation) covers that route.

## Rules that cap or expose the fee

Three markets show how differently regulators treat payment-linked charges.

**European Union.** Article 19 of the [Consumer Rights Directive](https://www.legislation.gov.uk/eudr/2011/83/article/19/adopted) tells member states to prohibit traders from charging consumers, for the use of a given means of payment, fees that exceed the cost borne by the trader for the use of such means. The wording covers "a given means of payment" and doesn't single out cards. National laws implement it, and whether a COD charge counts as a payment fee or a delivery service can vary, so confirm locally. COD matters in parts of Europe: Shopify's [guide to COD in Italy](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/sell-in-italy/italy-cash-on-delivery) says it accounts for 1 in 10 ecommerce transactions there.

**United Kingdom.** Regulation 4 of the [Consumer Rights (Payment Surcharges) Regulations 2012](https://www.legislation.gov.uk/uksi/2012/3110/regulation/4) uses nearly the same words: a trader must not charge consumers, for the use of a given means of payment, fees that exceed the cost borne by the trader for the use of that means.

**India.** The Central Consumer Protection Authority issued guidelines listing 13 specified dark patterns, drip pricing among them, according to a [Press Information Bureau release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1983994) dated 8 December 2023. On 3 October 2025, [Deccan Herald reported](https://www.deccanherald.com/business/pralhad-joshi-promises-action-against-e-commerce-platforms-over-additional-charge-on-cash-on-delivery-orders-3751562) the consumer affairs minister saying the department had received complaints about platforms charging extra for cash on delivery, describing the practice as a dark pattern, and announcing an investigation. I found no published outcome, so treat any COD fee in India as a live risk and check the current position.

Two habits follow from all three. Keep the fee at or below a cost you can document, which the worked example gives you. And show it early, with the amount, before the buyer reaches the final step. For the Middle East, Southeast Asia and other markets, check the local consumer regulator before launching.

## A decision rule you can run this week

1. Calculate the break-even fee from your own courier invoice and refusal rates.
2. If the result is under roughly 1% of your average order value, skip the fee. The friction probably costs more than it recovers.
3. If it is material, check the rule in each market you sell to and cap the fee at documented cost.
4. Pick the method: a COD shipping rate if you can tie the payment option to it, an app if you need a separate line.
5. Place test orders with card, COD, a discount code and a shipping refund.
6. Run it for a fixed period and compare COD share, refusal rate and delivered orders with the period before.
7. Remove it if lost orders pass your threshold.

The 1% line in step 2 is my rule of thumb, not a sourced benchmark. Adjust it to your margin.

## Frequently asked questions

### Does Shopify charge a transaction fee on cash on delivery orders?

Shopify's help page on manual payment methods says you aren't charged third-party transaction fees for manual payments, and cash on delivery is one of the manual methods it lists. Your courier may still bill a cash-handling charge for collecting the money, so check the courier rate card. That charge, not a Shopify fee, is usually what a COD fee is meant to recover.

### Can a COD fee be a percentage of the order value?

Shopify's flat shipping rates can change by order-amount bands, so a stepped fee is possible without an app. A true percentage normally needs an app that calculates it. Before choosing, check how your courier bills cash collection. If the courier charges a fixed amount per parcel, a percentage fee will overcharge large orders, which is hard to defend under cost-based rules.

<section class="blog-cta">
  <h2>Find out what COD really costs before you price a fee</h2>
  <p>MlabsGrowth maps your COD refusals, courier charges and confirmation steps, then sets up the order flow that cuts failed deliveries so any fee you keep is small and defensible.</p>
  <p><a href="/services/order-operations">See the COD and order operations service</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- Shopify Help Center, [Manual payment methods](https://help.shopify.com/en/manual/payments/manual-payments), retrieved 2026-12-09.
- Shopify developer documentation, [Create the payments function](https://shopify.dev/docs/apps/build/checkout/payments/create-payments-function), retrieved 2026-12-09.
- Shopify Help Center, [Setting up shipping zones and rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates), retrieved 2026-12-09.
- Shopify Help Center, [Cash on delivery in Italy](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/sell-in-italy/italy-cash-on-delivery), retrieved 2026-12-09.
- legislation.gov.uk, [Directive 2011/83/EU on consumer rights, Article 19](https://www.legislation.gov.uk/eudr/2011/83/article/19/adopted), as originally adopted, retrieved 2026-12-09.
- legislation.gov.uk, [The Consumer Rights (Payment Surcharges) Regulations 2012, regulation 4](https://www.legislation.gov.uk/uksi/2012/3110/regulation/4), retrieved 2026-12-09.
- Press Information Bureau, Government of India, [release on the Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1983994), 8 December 2023, retrieved 2026-12-09.
- Deccan Herald, [report on extra charges for cash-on-delivery orders](https://www.deccanherald.com/business/pralhad-joshi-promises-action-against-e-commerce-platforms-over-additional-charge-on-cash-on-delivery-orders-3751562), 3 October 2025, retrieved 2026-12-09.
