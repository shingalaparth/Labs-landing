---
layout: ../../layouts/BlogPostLayout.astro
draft: false
title: "How to Hide Sold Out Products on Shopify Safely"
description: "Hide sold out products on Shopify without losing in-stock items. Check collection rules, search suggestions and restock visibility before sending paid traffic."
publishedOn: "2026-12-15"
updatedOn: "2026-12-15"
category: "Shopify conversion"
author: "Mehul"
coverImage: "/Blogs/hide-sold-out-products-shopify/collection.svg"
coverImageAlt: "A collection grid with an unavailable bag removed from view"
---

To hide sold out products on Shopify, turn on inventory tracking and require positive inventory in the smart collection your shoppers visit. Set unavailable products to hidden in Search & Discovery if you also want them out of search results and suggestions. Before saving, check whether your collection accepts **any** matching condition, because adding a stock rule there can bring unrelated merchandise onto the page.

<figure class="blog-feature-image"><img src="/Blogs/hide-sold-out-products-shopify/collection.svg" alt="A collection grid with an unavailable bag removed from view" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>A shopper browsing bags should still see bags after the stock rule changes.</figcaption></figure>

## Where should you hide sold out products?

Start with the link in your ad. Open it on a phone in a private browser window and follow the same path a shopper would take. A collection grid, the catalog, a search suggestion and a product page can all show the same bag. The right change depends on where that bag gets in the way.

| Shopper’s task | Recommended change | What to check next |
| --- | --- | --- |
| Browse bags available to ship | Require stock in the bags collection | An available scarf stays out |
| Find a particular bag by name | Put unavailable search results last if a restock is planned | Shoppers can still find the sign-up form |
| Browse an immediate dispatch range | Hide unavailable results if that policy suits the whole store | Try a partial name in search |
| Pick a colour on a product page | Review the variant picker | Available colours remain selectable |

A sold-out badge can be useful.

Removing the words while keeping the card in place sends a shopper through to a dead end with even less warning. Keep the badge until you know what you want to do with the card.

## Preserve the collection’s original meaning

Open **Products → Collections** and find the collection from the landing page. Save a copy of its current conditions and matching mode. If someone handpicked the products, decide who will remove and restore them, or prepare a separate smart collection for review before changing the destination of a campaign.

For a collection already using a single category tag, follow [Shopify’s instructions for hiding out-of-stock products](https://help.shopify.com/en/manual/inventory-and-locations/setup/hide-out-of-stock). With tracking enabled, add **Inventory stock is greater than 0** as Shopify specifies and choose **Match all conditions** in the source. Save and inspect the storefront.

Pause if the collection currently matches *any* of several tags. Imagine a weekend edit that includes canvas bags or leather bags. Changing the setting to require every condition would mean a bag needs both tags to qualify. A perfectly good canvas tote could disappear. Instead, give the intended products a shared tag such as `weekend-bags`. Check that the tagged set matches the original selection before applying the inventory condition. Make someone responsible for adding that tag to future launches. [Shopify’s collection conditions reference](https://help.shopify.com/en/manual/products/collections/conditions) explains the available fields if a product type already captures the range and saves you the tagging work.

## The scarf test

Illustrative example. A store promotes a bag collection with a yellow tote in stock, a black satchel awaiting replenishment and a wool scarf available elsewhere in the shop. Use these roles to choose real products from your catalog.

<figure class="blog-feature-image"><img src="/Blogs/hide-sold-out-products-shopify/scarf-test.svg" alt="Comparison of which bags and scarf appear under any and all conditions" width="1600" height="900" loading="lazy" decoding="async"><figcaption>Illustrative example. The conditions are a bags tag and positive stock. Only the tote meets both.</figcaption></figure>

With **Match any**, the satchel qualifies because it carries the bags tag. The scarf qualifies because it has stock. The tote passes either way, so looking only for your bestseller tells you almost nothing about whether the change worked.

With **Match all**, the tote stays and the other cards disappear. Search the entire collection for the scarf before signing off. A sort order that puts accessories near the end can make a broken rule look fine on the opening screen.

If the tote disappears too, restore the previous conditions while you compare its tag and inventory record against the saved selection. The [Shopify collection visibility checks](/blog/shopify-products-not-showing-collection) can help isolate a publication or menu issue when the conditions look right.

## Search and the catalog need separate decisions

Try typing the satchel’s name without submitting the search. Then submit it.

[Shopify’s Search & Discovery settings](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search) let you hide unavailable items, display them or place them last across both predictive search and the results page.

Think about a returning customer who knows exactly which satchel they want. If you expect a new shipment, placing unavailable results last gives that shopper a path back to the product. Check your [back-in-stock notification setup](/blog/shopify-back-in-stock-notifications) before relying on that path. A sign-up form that accepts the wrong colour will make the restock email disappointing.

Check the **Shop all** menu link too. If it leads to `/collections/all`, follow the catalog instructions in Shopify’s [stock visibility documentation](https://help.shopify.com/en/manual/inventory-and-locations/setup/hide-out-of-stock) to control that collection separately. Editing Bags alone leaves a different destination untested.

## What happens when stock comes back?

Shopify says qualifying products [return to the collection when inventory is received](https://help.shopify.com/en/manual/inventory-and-locations/setup/hide-out-of-stock). Put a storefront check on the receiving team’s task list for the next real delivery. Avoid entering fictional stock on a live product just to trigger the change.

Check the actual variant that arrived. Open the collection, choose the replenished colour and add it to the cart. Repeat the search using the same words you recorded earlier. If your store serves several markets, repeat the journey with the destination selected in the campaign.

Keep preorders on a separate list. Shopify lets merchants [continue selling when out of stock](https://help.shopify.com/en/manual/inventory-and-locations/setup/selling-when-out-of-stock), so an item that accepts orders can still fail a positive inventory rule. Give an intentional preorder a route of its own with a clear dispatch promise.

Finally, check every ad that links straight to the satchel. A cleaner collection cannot help someone who bypasses it. Redirect the campaign to a relevant alternative or pause it until replenishment. Use the [inventory planner](/tools/inventory-planner) to plan the next purchase around demand and lead time.

<section class="blog-cta">
  <h2>Check the collection before restarting ads</h2>
  <p>MlabsGrowth can review your campaign links, test collection rules against real products and check how shoppers reach a restock form when their preferred colour sells out.</p>
  <p><a href="/services/store-conversion">Review your Shopify conversion path</a> or browse <a href="/services">all MlabsGrowth services</a>.</p>
</section>

## Sources

- Shopify Help Center, [Hiding out of stock products](https://help.shopify.com/en/manual/inventory-and-locations/setup/hide-out-of-stock), accessed December 15, 2026.
- Shopify Help Center, [Modifying search with Shopify Search & Discovery](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search), accessed December 15, 2026.
- Shopify Help Center, [How collection conditions work](https://help.shopify.com/en/manual/products/collections/conditions), accessed December 15, 2026.
- Shopify Help Center, [Selling out of stock products](https://help.shopify.com/en/manual/inventory-and-locations/setup/selling-when-out-of-stock), accessed December 15, 2026.
