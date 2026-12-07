---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Customer Entered Wrong Shipping Address: What to Do"
description: "Customer entered wrong shipping address? Fix it before dispatch, redirect or recover a shipped parcel, and price each option before you reply or reship."
publishedOn: "2026-12-07"
updatedOn: "2026-12-07"
category: "COD & order operations"
author: "Mehul"
coverImage: "/Blogs/customer-entered-wrong-shipping-address/wrong-address-parcel-hero.svg"
coverImageAlt: "Parcel with a crossed out shipping address and a corrected address beside it"
faqs:
  - question: "What if the customer only forgot an apartment or flat number?"
    answer: "Treat it as a wrong address, not a minor typo. Before dispatch, add the number to the order and reprint the label. After dispatch, ask the carrier whether it accepts an added unit number, and tell the customer to watch tracking for a failed attempt or a collection notice."
  - question: "Should I also update the address saved on the customer profile?"
    answer: "Only if the customer says the old saved address is wrong for good. A one-off change, such as sending a gift or shipping to a workplace, should stay on that order. Ask in the same message where you confirm the correction, so the next order does not repeat the mistake."
---

When a customer entered wrong shipping address details, your next move depends on where the parcel physically is. Before a label exists, edit the order. After the label but before the first scan, void it and buy a new one. Once the carrier has the box, editing the order changes nothing, so ask for a redirect or wait for the return.

<figure class="blog-feature-image"><img src="/Blogs/customer-entered-wrong-shipping-address/wrong-address-parcel-hero.svg" alt="Parcel with a crossed out shipping address and a corrected address beside it" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Fixing the record is easy. Fixing the box depends on who is holding it.</figcaption></figure>

## Confirm the request before you touch the order

Not every "please change my address" email comes from the buyer. Ask for a reply from the email or phone number already on the order. Then compare the old and new destinations.

A corrected house number is routine. A switch to another city on an expensive first order is not, and it deserves the checks in the [high-risk order guide](/blog/shopify-high-risk-order) before anything ships. Write down who asked, when, and the full new address exactly as they sent it.

## Three situations before the parcel moves

### No label yet

Put the order on hold so nobody picks it mid-edit. Shopify's [help page on editing customer details](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details) says you can change the shipping address after an order is placed, but not the billing address. Open the order, use the menu in the Customer section, choose to edit the shipping address, and save.

Watch the tax prompt. The same Shopify page says taxes are recalculated for the new destination only on unfulfilled orders, and you decide whether to collect or refund the difference. Check the shipping charge yourself too, especially if the new address is in another zone or country.

### Label bought, not yet scanned

Editing the order does not rewrite a printed label. Void it first. Under Shopify's [rules for voiding shipping labels](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/managing-labels/voiding-labels), a label can be voided if it is no older than 30 days, has no tracking events, was not bought as USPS First Class Mail and was not added to a USPS manifest within the last 15 minutes.

Pull the old label off the box. Really. A voided label that stays on a parcel is how a corrected order still goes to the wrong door.

### Already sent to a warehouse or 3PL

Your store is only one copy of the address. Cancel or pause the fulfillment request, get written confirmation that the warehouse stopped it, then send it again with the new details. The same applies to a separate shipping app that imported the order earlier.

## Wrong address after the carrier has the parcel

Now you are asking, not editing. What you can ask for varies by carrier and country, and none of these requests is certain.

| Carrier example | Who can act | What the carrier states |
| --- | --- | --- |
| USPS Package Intercept (US domestic) | Sender | $19.45 per piece plus possible postage; not guaranteed |
| Canada Post Package Redirection | Commercial account holder | $13 per package plus shipping fees, if it succeeds |
| Australia Post parcel redirect | Recipient with a matched MyPost account | Available until the parcel is on the delivery vehicle |

For the US, the $19.45 fee comes from USPS [Notice 123, the price list effective July 12, 2026](https://pe.usps.com/resources/PriceChange/July%202026%20Price%20Change%20-%20Notice123%20PDF%20-%207.2.26.pdf). The [USPS Package Intercept FAQ](https://pi.usps.com/cpi/faq.jsp) adds that the service excludes international mail, is not guaranteed and offers no refunds, and that redirected pieces can carry Priority Mail postage. So treat the fee as money at risk. The same FAQ says requests made at a Post Office send the item back to you; a new delivery address is an option on commercial online requests.

Canada Post says its [Package Redirection tool](https://www.canadapost-postescanada.ca/cpc/en/commercial/manage-shipments/package-redirection.page) works only for packages that originate in Canada and are still in the country. The $13 fee is in Canadian dollars. Australia Post explains that [the recipient can redirect a parcel](https://auspost.com.au/help/collection-delivery/redirect-parcel-change-address) when the sender passed along their registered email, mobile number or customer number. That is a good reason to include contact details in every shipment record.

Using another courier? Contact them as the shipper, quote the tracking number, and ask three things: can you change the address, what does it cost, and is the fee charged if the attempt fails?

## Redirect now or wait for the return?

Most advice stops at "contact the carrier". The harder question is whether paying is worth it, so here is an illustrative example in any currency, not real store data.

The goods cost you 20, a label costs 8 and packing costs 2. A redirect would cost 20 in total, and a returned parcel costs you 8 in return charges. Some carriers charge nothing for returns and some charge more, so use your own rate.

If you wait and the parcel comes back, resending it costs 18 extra: the return charge, a new label and new packing. If it never comes back, a replacement costs 30. Let **q** be your honest estimate of the chance it returns.

**Expected cost of waiting = q × 18 + (1 − q) × 30**

| Chance the parcel returns | Cost of waiting | Cost of a successful redirect | Cheaper choice |
| --- | --- | --- | --- |
| 90% | 19.2 | 20 | Wait, narrowly |
| 50% | 24.0 | 20 | Redirect |
| 10% | 28.8 | 20 | Redirect |

The break-even sits near 83% in this example. An address that does not exist will often bounce, so waiting can be reasonable. A real address belonging to someone else is riskier, because a stranger may simply keep the box. Remember the table assumes the redirect works; a failed paid attempt adds its fee to the waiting cost.

<figure class="blog-feature-image"><img src="/Blogs/customer-entered-wrong-shipping-address/redirect-or-wait-chart.svg" alt="Bar chart comparing the illustrative cost of waiting for a return with paying to redirect" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative figures only. Replace them with your carrier's fee, return charge and product cost.</figcaption></figure>

Time matters as well. If the order is a gift with a date attached, shipping a second parcel at once may keep the customer even when it costs more. Our [unit economics calculator](/tools/unit-economics) shows how much margin an order can give up before it stops paying.

## Decide who pays, then say it once

Write the rule before you need it. A workable version: if the address on the order was entered incorrectly by the buyer, the buyer pays the actual redirect or reshipping cost; if your team or system introduced the error, the store pays. Check the original order record before assigning fault.

Then send one clear message:

> Your order #1234 was shipped to the address entered at checkout: [old address]. We can [redirect it / resend it when it returns] to [new address] for [amount], or refund [amount] once it is back with us. Please reply by [date].

Do not promise delivery to the new address until the carrier confirms.

## Rules and habits differ by market

In the UK, section 29 of the [Consumer Rights Act 2015](https://www.legislation.gov.uk/ukpga/2015/15/section/29) says goods stay at the trader's risk until the consumer, or a person they identify, has physical possession. That section does not spell out the wrong-address case, so get advice before refusing a refund outright. In the EU, US, Canada, Australia, the Middle East and Southeast Asia, check the local consumer rules for each market before your policy goes live.

Cash on delivery changes the money. Across India, the Gulf and Southeast Asia, you may be holding no payment at all, so there is nothing to deduct a fee from. Confirm the corrected address before dispatching again, and consider asking for the second shipping charge in advance. An [automated COD confirmation call](/blog/ai-calling-cod-confirmation) can catch missing landmarks before the first attempt, and the [RTO cost guide](/blog/rto-cost-guide) prices the returns that slip through.

## Stop the same mistake at checkout

Turn on shipping address validation in your checkout settings. Shopify's [address collection documentation](https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences) lists 20 countries for these suggestions, including the US, Canada, Australia, France and South Korea. The UK, India and the Gulf states are not on that list, although Shopify says unsupported addresses are still inspected and its separate autocomplete feature covers the UK, India and Saudi Arabia, among others.

Next, review flagged orders before you buy labels. Shopify's [order address validation page](https://help.shopify.com/en/manual/fulfillment/managing-orders/validating-order-address) describes a yellow warning as something that might delay or fail delivery and a red error as very likely to. Make that review a daily step in your [order operations workflow](/services/order-operations), and log each failure with its cause. After a month, you will know whether the leak is checkout, support or the warehouse.

## Frequently asked questions

### What if the customer only forgot an apartment or flat number?

Treat it as a wrong address, not a minor typo. Before dispatch, add the number to the order and reprint the label. After dispatch, ask the carrier whether it accepts an added unit number, and tell the customer to watch tracking for a failed attempt or a collection notice.

### Should I also update the address saved on the customer profile?

Only if the customer says the old saved address is wrong for good. A one-off change, such as sending a gift or shipping to a workplace, should stay on that order. Ask in the same message where you confirm the correction, so the next order does not repeat the mistake.

<section class="blog-cta">
  <h2>Catch bad addresses before they become returns</h2>
  <p>MlabsGrowth can map your address flags, confirmation messages, warehouse holds and reshipping rules into one pre-dispatch workflow your team runs the same way every day.</p>
  <p><a href="/services/order-operations">Build an address check and order confirmation workflow</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- [Shopify Help Center, *Editing customer details on an order*](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details), retrieved 2026-12-07; no publication date shown.
- [Shopify Help Center, *Changing and voiding shipping labels*](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/managing-labels/voiding-labels), retrieved 2026-12-07; no publication date shown.
- [Shopify Help Center, *Setting up address collection preferences*](https://help.shopify.com/en/manual/checkout-settings/address-collection-preferences), retrieved 2026-12-07; no publication date shown.
- [Shopify Help Center, *Validating addresses in your Shopify admin*](https://help.shopify.com/en/manual/fulfillment/managing-orders/validating-order-address), retrieved 2026-12-07; no publication date shown.
- [USPS, *Notice 123 Price List*](https://pe.usps.com/resources/PriceChange/July%202026%20Price%20Change%20-%20Notice123%20PDF%20-%207.2.26.pdf), effective 2026-07-12; retrieved 2026-12-07.
- [USPS, *Package Intercept FAQs*](https://pi.usps.com/cpi/faq.jsp), retrieved 2026-12-07; no publication date shown.
- [Canada Post, *Package Redirection*](https://www.canadapost-postescanada.ca/cpc/en/commercial/manage-shipments/package-redirection.page), retrieved 2026-12-07; no publication date shown.
- [Australia Post, *Redirect parcel or change address*](https://auspost.com.au/help/collection-delivery/redirect-parcel-change-address), retrieved 2026-12-07; no publication date shown.
- [legislation.gov.uk, *Consumer Rights Act 2015, section 29*](https://www.legislation.gov.uk/ukpga/2015/15/section/29), in force 2015-10-01; retrieved 2026-12-07.
