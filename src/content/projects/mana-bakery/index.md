---
title: Mana Bakery
summary: Product showcase and online ordering with delivery option for a Jacksonville home bakery
type: client
role: Design, development, and site management
stack: ["Stripe", "JavaScript", "Netlify", "OpenRouteService", "HTML", "CSS", "Resend"]
cover: ./mana-bakery.png
coverCaption: Homepage with spinning carousel to feature new products
gallery:
  - src: ./mana-bakery-product-view.png
    caption: Product view for an individual item
  - src: ./mana-bakery-about-us.png
    caption: About Us page for the bakery and contact info
  - src: ./mana-bakery-checkout.png
    caption: Checkout session with Stripe checkout and delivery fees available
liveUrl: https://manabakeryjax.com
featured: true
status: ongoing-support
order: 1
---

## The problem
Mana Bakery was growing fast, but their ordering setup wasn't keeping up. Customers browsed baked goods on Instagram, placed orders through a Microsoft Form, and paid over Cash App, which meant the owners had to match payments to orders by hand. That worked at the start, but as orders grew they needed one place to show off each month's menu and let customers order and pay directly.

## What I built
- Online ordering and secure checkout with Stripe
- Automatic delivery fees calculated by distance from the bakery
- Instant order notification emails for the owners
- A product carousel showcasing each month's baked goods

## Challenges
**A delivery system that broke overnight.** While testing the site, I noticed delivery fees had stopped calculating. I traced it to OpenRouteService, the mapping service behind the distance calculation, which had shut down its old API without warning. I migrated the site to their new endpoints and had delivery working again quickly.

**A 12:30 AM bandwidth emergency.** One night I got an alert that the site was about to go offline for running out of hosting credits. The cause was large JPEG and PNG images using far more bandwidth than necessary. That night I converted every image to WebP, a modern format built for the web, cutting image sizes by up to 70% while keeping the photos looking just as good. The site stayed online, and it's been well within its limits since.

## Result
The site went live on January 5, 2026 and is now the center of Mana Bakery's business: it's where they send every customer who wants to order. Stripe lets them handle larger orders and process everyday sales faster, with no more matching payments by hand. The owners were happy enough to come back for a second project: an inventory system to manage their ingredients and stock.

As of December 2026, I still continue to provide support and updates to the site whenever needed

> "I think the website is very well organized and easy to navigate. It really helped the business because that attracts people to buy, even the people who are not as tech savvy."
>
> — Victoria, co-owner of Mana Bakery