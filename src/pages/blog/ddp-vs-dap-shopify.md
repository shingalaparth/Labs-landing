---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "DDP vs DAP Shipping on Shopify: How to Choose"
description: "DDP vs DAP shipping on Shopify explained: who pays duties, the double-charge trap, a worked cost example and a rule for choosing per market."
publishedOn: "2026-12-11"
updatedOn: "2026-12-12"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/ddp-vs-dap-shopify/ddp-vs-dap-hero.svg"
coverImageAlt: "Two parcel routes compared, one with duties paid at checkout and one with duties due at the door"
---
DDP (delivered duty paid) means you collect duties and import taxes at checkout and ship on a label that tells the carrier they are already paid. DAP (delivered at place) means the buyer pays them to the carrier at the door. For DDP vs DAP shipping on Shopify, the right answer depends on your refusal rate, the carrier fee at the door and how much a surprise bill hurts your checkout.

<figure class="blog-feature-image"><img src="/Blogs/ddp-vs-dap-shopify/ddp-vs-dap-hero.svg" alt="Two parcel routes compared, one with duties paid at checkout and one with duties due at the door" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>The same parcel, two moments when the buyer can be asked to pay.</figcaption></figure>

## DDP vs DAP shipping: what changes for your order

Shopify defines both terms in its help centre. Under [DDP, the seller takes responsibility for import costs such as duties, taxes and brokerage fees](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms), and you can collect payment for them at checkout. Under DAP, the seller only handles shipping, and the customer pays import costs to the carrier on delivery.

Nothing is free in either case. Someone pays the tax. The question is when the buyer sees the number and who carries the risk if they refuse it.

## The double-charge trap

Switching on duty collection at checkout is only half the job. Shopify warns that if you [charge duties at checkout but use a standard shipping label, the customer pays twice](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks): once on your site and again at the door.

So the fix is a process, not a toggle. Check each international order for a Duties line item. Buy a DDP label only when duties were collected. Mark the commercial invoice DDP or DAP to match. If a label's details differ from what Shopify used to calculate the charge, extra fees can appear.

Carrier support matters too. Through Shopify's own carrier accounts, [DDP labels exist only for specific carriers](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms). If your carrier isn't on that list, check what it offers before you collect anything.

## A worked cost example

Every figure here is an illustrative example, not a benchmark. Take a $100 / £80 / ₹8,300 order where the estimated duty and import tax is $18, and the carrier adds a $12 brokerage fee when it collects at the door.

**Under DAP:** the buyer sees $100 at checkout and is asked for $30 on delivery. Suppose 8 in 100 buyers refuse. Each refusal costs you outbound postage of $15, return postage of $15 and $3 of handling: $33. Across 100 orders that is 8 × $33 = $264, or $2.64 per order.

**Under DDP:** the buyer pays $118 at checkout. The $18 passes through to customs. You absorb the $12 brokerage fee unless you build it into your shipping rate, because [Shopify notes that carrier brokerage fees are not included in checkout collection](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms). Absorbed, that is $12 per order.

On cost alone, DAP looks cheaper here. DDP only wins on cost when this holds:

*refusal rate × cost per refusal > brokerage fee you absorb*

With a $33 refusal cost and a $12 fee, refusals would need to pass about 36% before DDP pays for itself on this line alone. So the case for DDP rests on other things: fewer abandoned checkouts caused by an unexpected bill, fewer support tickets, and fewer parcels stuck in customs.

<figure class="blog-feature-image"><img src="/Blogs/ddp-vs-dap-shopify/ddp-vs-dap-cost-example.svg" alt="Bar comparison of per-order cost under DAP refusals and under DDP absorbed brokerage in an illustrative example" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative example: expected cost per order under each model.</figcaption></figure>

Run your own numbers in the [unit economics calculator](/tools/unit-economics) before you decide.

## Why the door is the risky moment

A refusal at the door is not a small event. In the UK, [the carrier normally holds a parcel for about three weeks, and if the bill is unpaid it is returned to the sender](https://www.gov.uk/goods-sent-from-abroad/vat-and-duty-on-goods-sent-from-abroad). You have then paid shipping twice and still owe a refund.

That pattern looks a lot like a failed cash-on-delivery order, and the same logic applies. Our [guide to the real cost of RTO](/blog/rto-cost-guide) shows how a returned parcel eats the margin of several good ones. If you already ask for money at the door in some markets, the [cash on delivery fee guide](/blog/shopify-cash-on-delivery-fee) covers the parallel decision.

## How the rules differ by country

Thresholds and who collects vary a lot. In the UK, [VAT applies to nearly all goods sent from abroad, with customs duty generally starting above £135](https://www.gov.uk/goods-sent-from-abroad/vat-and-duty-on-goods-sent-from-abroad). Other markets, including the US, EU, Canada, Australia, India and the Gulf, set their own thresholds and rates, and some changed recently. Shopify's [duties overview](https://help.shopify.com/en/manual/cross-border/duties) explains that customs authorities set the amount from the product's classification, its origin and the destination's rules.

Treat any threshold you remember as out of date until you have checked the destination's official page.

If a domestic sales-tax, VAT or GST line is missing before import charges are considered, use the [Shopify tax checkout test](/blog/shopify-tax-not-calculating) to isolate registration, product, customer and market settings.

## A rule for choosing per market

Pick by market, not once for the whole store.

1. **Choose DDP** where your carrier supports it, orders are high-value and refusals or held parcels are already showing up in support.
2. **Choose DAP** where volume is tiny, the carrier has no DDP option, or checkout estimates would be unreliable.
3. **Recheck products first.** Shopify says to confirm HS codes, country of origin and product category before collecting at checkout, and to consider [switching collection off during flash sales](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks).
4. **Say it in your policy.** State who pays what in your shipping policy and confirmation emails, whichever model you pick.
5. **Review monthly.** Track refusals, held parcels and carrier invoices against Shopify's estimates for each country.

Refunds need care. If you refund a fulfilled order you can return the duties to the customer, but Shopify states the carrier does not refund the DDP label cost.

<section class="blog-cta">
  <h2>Stop international parcels dying at the door</h2>
  <p>MlabsGrowth can map your top destination markets, set up order confirmation and delivery follow-up, and flag the orders most likely to be refused before they ship.</p>
  <p><a href="/services/order-operations">See how MlabsGrowth handles order operations</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

All pages opened and checked on 2026-12-11.

- [Shopify Help Center: Duties and import taxes](https://help.shopify.com/en/manual/cross-border/duties)
- [Shopify Help Center: Carriers and shipping terms for international orders](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Shopify Help Center: Additional tasks for collecting duties and import taxes at checkout](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks)
- [GOV.UK: VAT and duty on goods sent from abroad](https://www.gov.uk/goods-sent-from-abroad/vat-and-duty-on-goods-sent-from-abroad)
