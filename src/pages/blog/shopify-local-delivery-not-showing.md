---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "Shopify Local Delivery Not Showing? Test the Cart"
description: "Shopify local delivery not showing at checkout? Test a mixed cart, address and payment path to find the cause before changing your delivery area."
publishedOn: "2026-12-16"
updatedOn: "2026-12-16"
category: "Shopify conversion"
author: "Mehul"
coverImage: "/Blogs/shopify-local-delivery-not-showing/delivery-route.svg"
coverImageAlt: "Separate stock locations leave a gift order without a delivery route"
---

Shopify local delivery not showing at checkout? Try the same address through standard checkout with a product you know the local shop can deliver, then add the rest of the basket back. Under [Shopify’s local delivery rules](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery), a single eligible location must be able to supply the whole physical order, so even a small add-on can remove the option.

<figure class="blog-feature-image"><img src="/Blogs/shopify-local-delivery-not-showing/delivery-route.svg" alt="Separate stock locations leave a gift order without a delivery route" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>A nearby customer can still be out of reach for a particular basket.</figcaption></figure>

## Shopify local delivery not showing for a gift order

Imagine a florist advertising local delivery on a bouquet. A shopper adds a vase from the cart drawer. The checkout still offers courier shipping, but the local delivery option has disappeared. The shopper needs the flowers for an anniversary dinner tonight. 

A parcel arriving later in the week is useless.

Start by saving the exact variant names, quantities and checkout route.

Ask whether the shopper used a wallet button before entering the delivery address. Keep personal details out of shared screenshots. Use a business address you have permission to test wherever possible.

Look at the other choices on screen. If ordinary shipping is missing too, run the [Shopify shipping rate checks](/blog/shopify-shipping-rates-not-showing) alongside the local test. If the courier rate appears, leave it alone while you investigate. A working courier quote tells you little about which shop could send a driver.

## Rebuild the basket at a fixed address

Use the storefront a customer sees. Choose an address inside the service area, select the suggested address and follow standard checkout. Keep the same market and currency throughout.

Check the local zone’s minimum order price before comparing baskets. If the vase alone falls below it, a failed vase test tells you very little about stock.

For this illustrative example, assume both shops deliver to the address and neither requires a minimum spend. The market shop has bouquets. The station shop has vases. Each can dispatch its own stock today.

| Illustrative basket | Market shop can supply | Station shop can supply | Expected local option |
| --- | --- | --- | --- |
| Bouquet alone | Yes | No | Visible |
| Vase alone | No | Yes | Visible |
| Bouquet with vase | No | No | Missing |

<figure class="blog-feature-image"><img src="/Blogs/shopify-local-delivery-not-showing/basket-matrix.svg" alt="Bouquet and vase qualify separately but fail together at both shops" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Read across each row. A complete basket needs a yes from a shop that serves the address.</figcaption></figure>

Now remove the vase.

Does local delivery return? If so, repeat with another vase colour that the market shop actually carries. A successful substitution gives the merchandising team a specific change to try in the cart drawer while operations checks the original variant.

There’s a useful twist. If the original combination works until the shopper increases the bouquet quantity, look for a shortage at the shop that stocks the vase. Plenty of flowers elsewhere can hide the problem when you look only at a store total.

## Trace the stock to a dispatch point

Open the affected variants in the admin and write down available stock by location.

[Shopify’s overview of locations](https://help.shopify.com/en/manual/inventory-and-locations/locations) explains how stores, warehouses and other sites fit into inventory management. Match the location names to the places your drivers actually collect from.

For each item, cross out every site that cannot provide the requested quantity. Then cross out sites that cannot fulfill online orders or have local delivery disabled. Check the remaining names against the delivery area. A name must survive on every item’s list.

Pay particular attention to accessories supplied by a partner. Use [Shopify’s explanation of inventory across locations and apps](https://help.shopify.com/en/manual/inventory-and-locations/setup/multi-managed-inventory) to check how the accessory is stocked. A supplier might be able to ship a vase directly to the customer while your florist has no way to put it in the van.

If the lists have no shop in common, give the shopper a combination you can dispatch. For a recurring problem, consider stocking the popular accessory alongside the bouquet. Confirm the physical transfer before updating availability. Otherwise the next person to discover the shortage could be the driver.

## What if the same basket works for staff?

Compare checkout paths before editing the delivery zone. According to [Shopify’s accelerated checkout guidance for local delivery](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery), Shop Pay is supported. Choosing Apple Pay, Google Pay, Amazon Pay or PayPal at the start of checkout can prevent local delivery from appearing.

Repeat the shopper’s route on the same device with the same basket.

Then start again through regular checkout. Stop before paying. If the option returns, try a short instruction beside the cart button, such as “For local delivery, choose Checkout and enter your delivery address.” Make sure the button name matches the mobile storefront.

If the paths agree, vary the address instead. Shopify requires Google to verify the address. Select the suggested street address and check that the unit details still describe the correct destination. Avoid substituting a nearby building just to make checkout accept the order.

### Check boundaries across markets

Under [Shopify’s delivery area requirements](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery), radius delivery requires an address in the same state or province as the dispatch point. Postal code delivery requires a listed code in the same country. A short drive across a state line can therefore fail a radius test even when the map looks convincing.

For a shop near a boundary, keep test addresses on either side. Check the local postal format against the configured list before expanding coverage. Ask dispatch whether the route is practical during the promised delivery window.

## Leave a reproducible note for the next shift

Record the smallest change that made the option disappear. An illustrative handoff might read “Market bouquet works at the office address through regular checkout. Adding the clear vase removes local delivery. The green vase keeps it available. Check clear vase stock at Market before restoring the suggestion.”

After the fix, replay the original failing basket, the working substitute and an address outside the service area. The last test catches an accidental expansion. Add the successful route to your [Shopify conversion audit checklist](/guides/shopify-conversion-audit-checklist) so the next cart redesign gets checked with a real delivery constraint.

<section class="blog-cta">
  <h2>Check the delivery promise on your cart</h2>
  <p>MlabsGrowth can trace a missing local option from the product offer through mobile checkout and identify which add-ons need clearer delivery guidance.</p>
  <p><a href="/services/store-conversion">Review your Shopify conversion path</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- Shopify Help Center, [Setting up local delivery for online orders](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery), accessed December 16, 2026.
- Shopify Help Center, [Locations](https://help.shopify.com/en/manual/inventory-and-locations/locations), accessed December 16, 2026.
- Shopify Help Center, [How inventory works with multiple locations and apps](https://help.shopify.com/en/manual/inventory-and-locations/setup/multi-managed-inventory), accessed December 16, 2026.
