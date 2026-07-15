# Design inspiration — references reviewed

A record of outside sites we've evaluated, what we're taking from them, and what we're
deliberately not. Add to this as new references come up, so the same debate isn't had twice.

---

## icecreamfactory.nl — reviewed 2026-07-14

**Reference:** https://www.icecreamfactory.nl/en/product-range/
**Verdict: take the structural pattern, reject the visual language.**

### What it is

Ice Cream Factory is a Dutch (Veghel) **B2C** organic ice-cream brand selling finished
consumer goods: scoopable tubs, chocolate-coated lollies, fruit sorbets, a vegan range. Its
product-range page presents each product as a card that expands to reveal nutritional values
per 100 ml, a full ingredient list with organic-certification asterisks, storage instructions
("frozen at −18 °C, do not refreeze after thawing"), and allergen warnings.

Worth being clear about what they are relative to us: **they are a customer archetype, not a
peer.** A manufacturer of finished ice cream is exactly the kind of business that buys premix,
stabilisers and emulsifiers. We are upstream of them.

### Reject: the visual register

Their design job is appetite appeal — candy colours, product-beauty photography, flavour-
romance copy ("pistachio butter from Horizon", "the best Sicilian lemons"). `PRODUCT.md` names
this register as our explicit anti-reference:

> Anti-reference: consumer FMCG playfulness — no candy colours, mascots, retail ice-cream styling.

Adopting their surface would make Vintop look like the thing it supplies, which directly
undercuts the first rung of our belief ladder ("a real manufacturer, not a trader").

### Take: per-product addressability + in-place spec disclosure

One structural idea transfers cleanly, and it's the valuable one:

> **Every product is individually addressable, and its hard facts are disclosed in place** —
> in the card, not in a PDF and not behind a "contact us for details".

That is the consumer-goods dialect of exactly what a B2B ingredients buyer needs. And we
already own the B2B equivalent: the **Description → Dosage → Packing** triad the old WordPress
site used on every product, which `PRODUCT.md` elevates to design principle #3, *spec-sheet
clarity*. `docs/info.md:149` makes the same observation independently:

> *Note the consistent product-detail pattern already in use: Description → Dosage → Packing.
> This is a strong structure to carry into the redesign.*

So the primitive is right and already in the codebase — `SpecSpotlight` renders exactly this
triad. **It doesn't need a redesign. It needs rows.**

### Why this matters for us specifically

Our site currently does the opposite of the pattern. Products exist only as **prose, in three
places that duplicate each other**:

| Where | Form |
|---|---|
| `app/components/sections/Categories.tsx:31-33` | a run-on sentence of nine product names |
| `app/components/sections/SpecSpotlight.tsx:1-29` | the only structured product data in the repo — two products |
| `app/components/sections/ContractMfg.tsx` | `STAR_PRODUCTS`, thirteen names in one `·`-delimited string |

Ice Tea appears in all three, phrased differently each time. No product name is linkable,
filterable, or individually enquirable — `EnquiryForm.tsx`'s `NEEDS` select offers five coarse
buckets, so a buyer cannot ask about a specific SKU.

And the catalog itself is deferred to the form: *"Ask for the full product list."* A purchasing
manager arriving from IndiaMART to answer **"do they make what I need?"** cannot answer it
without emailing someone. That is the conversion leak this pattern closes.

### Why we haven't built it yet

Data. `docs/info.md` names ~60 products and carries complete specs for **six**. Shelf life,
storage conditions, and allergens are absent for the *entire* catalogue — every SKU, no
exceptions. See `docs/client-data-request.md` for the full gap analysis and the ask.

The rough shape of the problem: a datasheet UI on this model needs ~10–12 fields × ~60 SKUs
≈ **700 data points. We have under 30.** Building it now ships beautiful empty tables, which
costs more credibility than the current honest deferral does. `SpecSpotlight`'s existing
approach — publish the two products that genuinely have full specs, then hand off to enquiry —
is the right instinct for the data we hold.

### When the data lands

Sketch only, not a commitment:

Lift product data out of the components into a typed module (`app/lib/products.ts`) — a
`Product` type with `slug`, `category`, `name`, `claim` and a spec record, replacing
`SpecSpotlight`'s untyped `string[][]`. `Categories` then becomes a real grid over that data
with a per-card expandable spec panel (use `<details>` — works without JS, keyboard-navigable
by default), and `EnquiryForm`'s `NEEDS` select gains SKU granularity, so "Ask about this
range" becomes "Enquire about Softee Premix" with the product prefilled.

The tokens in `app/globals.css` already support this with no new primitives: `.type-spec` is
the tabular-nums face built for dosages, `.view-rise` is the scroll reveal.

---

## Loose ends found while researching

Two things worth knowing so nobody rediscovers them the hard way.

**`docs/web-design.md` is not a design guide.** It is a byte-near-duplicate of `docs/info.md`
(the only deltas: `info.md` has a ZoomInfo tech-stack line and a footer). `AGENTS.md` already
warns about this. Note also that `info.md` closes by pointing at a companion document,
"Vintop-Website-Design-Guide.md" — **that file does not exist anywhere.** Don't go looking.

**There is an undocumented sub-brand layer.** The marketplace listings in `docs/info.md:171`
reveal ~11 sub-brands the main site never surfaces: VinJel, WhipBro, Bakease, Ganga, ZenX,
Natvin, Puroflex, Smoothex, Via, GlucoVin, Top Bake. Which are live, which are dead, and which
are private-label-only is an open brand-architecture question for the client.
