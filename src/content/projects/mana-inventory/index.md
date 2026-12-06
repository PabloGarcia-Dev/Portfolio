---
title: Mana Inventory
summary: A private inventory and finance app built for the owners of Mana Bakery
type: client
role: Design, development, and site management
stack: ["Supabase", "JavaScript", "Netlify", "HTML", "CSS"]
cover: ./mana-inventory-stock.png
coverCaption: Ingredient stock overview (demo data)
gallery:
  - src: ./mana-inventory-new-purchase.png
    caption: Logging a restock purchase from the store
  - src: ./mana-inventory-sales.png
    caption: Logging sales, with a running total for pop-up events
  - src: ./mana-inventory-finance.png
    caption: Finances that update automatically with every sale and purchase
  - src: ./mana-inventory-recipes.png
    caption: Recipe library with stats on how each product is selling
  - src: ./mana-inventory-login.png
    caption: Private sign-in, accounts are created for the owners only
featured: true
status: ongoing-support
order: 2
---

## The problem
After the Mana Bakery website launched, the owners had a new problem: keeping track of what was in the kitchen. Ingredient stock, recipes, and expenses were spread across notes, Excel sheets, and memory, which made it hard to know what to buy and whether each month was actually profitable.

## What I built
- Ingredient tracking in grams, with manual adjustments for real-world use
- A recipe library linked to ingredients, so the app knows what each bake uses, plus stats on how each product sells
- Restock logging for store purchases, which updates stock and expenses in one step
- Sales logging with a running total, built for busy pop-up events
- A finance view that updates automatically with every sale and purchase
- An automatic shopping list based on what's running low
- A layout that works on both phone and laptop, since the owners use both

## Challenges
**Turning recipes into stock math.** Bakers think in recipes, but inventory lives in grams. Every recipe had to be broken down into exact ingredient amounts, so that logging a bake or a sale subtracts the right quantities from stock and flags what's running low. Recipes are stored per batch in each ingredient's base unit (grams, or "each" for countable items like eggs). When someone enters a different unit, like kilograms or cups, a conversion helper uses the ingredient's density to translate it, so all the stock math happens in one consistent unit.

**Designing for the people who'd actually use it.** The owners aren't technical, and they switch between a phone in the kitchen or at events and a laptop at home, so I kept every screen focused on a single task. My first version of stock adjustments had three options: "Add stock", "Waste", and "Recount/Spoilage". It made sense to me, but when I tested it with the owners, it confused them. I simplified it to just Add and Subtract, with an optional reason they can fill in if they want. It's a small change, but it taught me that what feels intuitive to the developer isn't always intuitive to the user.

**Keeping it free to run.** A small home bakery shouldn't pay monthly fees for an internal tool, so I designed it to run entirely on free plans. The app is a static front end hosted on Netlify, with Supabase handling only the data, so there are no extra servers to pay for. Changes that touch several items at once, like a purchase or a stock adjustment, go to the database as a single request instead of one per item, which keeps usage low. Ingredients are archived instead of deleted, so their history stays intact, and Supabase's built-in Row Level Security protects the data, so no separate login service is needed.

## Result
The app went live in November 2026 on a private site for the owners. Everything now lives in one place: no more juggling Excel sheets to track expenses, and the simple layout means even the least technical owner can see at a glance what to buy and what to cut back on.

> "I didn't really think that we needed a better way to manage our inventory since it was always Victoria who handled that stuff. But now I love going into the system to see how much we have of everything and I love that I have a place to keep track of my recipes!"
>
> — Valentina, co-owner of Mana Bakery