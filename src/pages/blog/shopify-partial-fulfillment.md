---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Shopify Partial Fulfillment for Split Shipments"
description: "Use Shopify partial fulfillment to ship available items now, match tracking to each parcel and keep backordered units visible to the next warehouse shift."
publishedOn: "2026-12-18"
updatedOn: "2026-12-18"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/shopify-partial-fulfillment/split-shipment.svg"
coverImageAlt: "A packed parcel leaves while the matching backorder stays open"
---

Use Shopify partial fulfillment to ship the items you have ready and leave the rest open on the same order. In the unfulfilled section, deselect anything staying behind, reduce the quantity for any partly packed line and attach tracking for the parcel leaving now.

<figure class="blog-feature-image"><img src="/Blogs/shopify-partial-fulfillment/split-shipment.svg" alt="A packed parcel leaves while the matching backorder stays open" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>The packing bench decides what goes on the shipment record.</figcaption></figure>

## A packing bench test for Shopify partial fulfillment

Imagine a customer ordering matching mugs and a bag of coffee as a housewarming gift. A mug has a cracked handle. The customer wants the coffee and the intact mugs sent ahead so there’s something to unwrap on moving day.

The tricky part is the mug line. Every mug has the same SKU. A packer who checks the product name against the box can get a perfect match and still tell Shopify that the whole set shipped.

**Illustrative example** for a manually fulfilled, prepaid shipping order from a single warehouse.

| Product | Ordered | In the box | Still owed |
| --- | ---: | ---: | ---: |
| Moss green mug | 4 | 3 | 1 |
| Coffee beans | 1 | 1 | 0 |
| Total units | 5 | 4 | 1 |

Read across each row. Subtract the packed quantity from the ordered quantity and say the balance out loud before closing the carton. If someone else picks up the order tomorrow, they should be able to tell exactly which colour to pull without opening a support ticket.

Set the damaged mug aside and record it through your normal inventory process. Leaving a unit open for the buyer tells the team what it owes. The stockroom still needs to know that the cracked mug can’t go into another box.

## Should you ship ahead?

Start with the delivery promise. Ask whether the items have value apart. Coffee can arrive before a mug. A curtain rail without its brackets may sit unopened while the buyer calls support to report missing hardware.

Give the buyer a realistic choice when timing allows. Explain what can leave now, when you expect the balance and who will cover the extra postage. If the incoming stock date is uncertain, commit to a date for an update. Record the agreement alongside the order.

For a discretionary split, compare the extra cost with the margin left on the sale. Use the [unit economics calculator](/tools/unit-economics) to estimate contribution, then deduct the additional label, packaging and handling costs once. Use that result to decide who can approve the expense. Keep any delivery commitments you’ve already made.

Check the payment record too. Shopify’s [payment capture instructions](https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/capturing-payments) explain that an authorized card payment has a capture deadline that depends on the provider. If stock is due after that deadline, have the payments owner review the order before dispatch. For cash on delivery, confirm the amount the courier will collect on each parcel and get agreement from the buyer before printing labels.

## Record what actually leaves the building

Work from Shopify admin on desktop for this walkthrough. It covers physical goods shipped by your own team. For pickup or local delivery, check the options on that order before promising a split.

### Check who controls the shipment

Open **Orders**, select the order and find the unfulfilled items assigned to your location. Shopify recommends manual fulfillment for stores that offer [partial shipments without a refund](https://help.shopify.com/en/manual/checkout-settings/order-processing). If a warehouse app already has the order, check its pick queue before making a manual entry. A second person could be packing the full order elsewhere.

### Set the line quantities

For a parcel ready to go with tracking from an outside carrier, follow Shopify’s [individual fulfillment steps](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment). Open **Mark as fulfilled** in the relevant section. Review every selected item. Clear the selection for anything entirely absent and change the quantity for a product that’s only partly in the carton.

In the illustrative example, enter **3** for the mugs and leave **1** for the coffee. Compare the screen with the contents before sealing the box.

If you’re preparing separate picking work in advance, use the menu in the unfulfilled section and choose **Split fulfillment** to group items by quantity. That creates separate work for the team. Wait until the parcel is ready before recording shipment.

### Match tracking and review the notification

Copy the tracking number from the label on the carton in front of you. Confirm the carrier and check the customer notification option before completing the fulfillment. Reopen the order and compare the remaining unfulfilled line with your packing sheet.

<figure class="blog-feature-image"><img src="/Blogs/shopify-partial-fulfillment/mug-balance.svg" alt="Three packed mugs and one open mug reconcile to four ordered mugs" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative example. Check the mug line independently of the coffee.</figcaption></figure>

For a review of who sends each message, map the handoff with the [MlabsGrowth order operations team](/services/order-operations).

## Leave a useful record for the next shift

A tracking link answers where the parcel is. The buyer still needs to know whether the missing mug was forgotten. Send a short note alongside the shipping confirmation if the standard message leaves that unclear.

**Illustrative customer message**

> Your coffee and 3 moss green mugs have shipped. We still owe you 1 matching mug. We’ll cover the extra postage and email you by Friday with a dispatch update. Please keep the tracking link for this parcel. The remaining mug will have its own link.

Give the open line an owner. Copy this handoff into the team’s order notes and put the follow-up on the owner’s calendar.

- **Outstanding item** — variant, quantity and reason for delay.
- **Stock release** — who will inspect the replacement and where it will arrive.
- **Customer promise** — next contact date, agreed postage and any balance due.
- **Close condition** — replacement dispatched, tracking checked and buyer updated.

Before adding the balance to a [batch fulfillment run](/blog/shopify-batch-fulfillment-pilot), have the picker read the open quantity from the current order. An old printout may still show the entire gift set.

When the replacement arrives, inspect the handle, pack the outstanding quantity and fulfill that remaining line with its own tracking. Check that nothing remains open and that support can retrieve both shipment records. If stock slips again, send the promised update even when there’s no new tracking link.

<section class="blog-cta">
  <h2>Keep backorders visible between shifts</h2>
  <p>MlabsGrowth can map how your team records split shipments, assigns outstanding items and follows up with buyers before a promised update is missed.</p>
  <p><a href="/services/order-operations">Plan your order follow-up workflow</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- Shopify Help Center, [Fulfilling orders individually](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment), accessed December 18, 2026.
- Shopify Help Center, [Setting up order processing and archiving](https://help.shopify.com/en/manual/checkout-settings/order-processing), accessed December 18, 2026.
- Shopify Help Center, [Capturing payments for orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/capturing-payments), accessed December 18, 2026.
