# Straight Talk DO Migration: Refill Flow

> 🖼️ **WORK GRID THUMBNAIL: ST DO Refill - Thumbnail 1842x870** (homepage card only, not on this page)

> 🖼️ **IMAGE: ST-DO-CaseStudyHero**  
> Alt text: Straight Talk refill dashboard, refill plan list, and Mini Cart on three tilted phones

## Overview

Half of Straight Talk's customers still redeem service with a physical PIN card, but the legacy experience buried that action inside device details, a small CTA nobody would find without already knowing it was there. I rebuilt single-line refill and its plan listing page from the ground up for Straight Talk's move to Verizon's unified DO platform, mapping the entire legacy journey before touching a single screen.

---

## TL;DR

- Cut single-line refill from eight legacy screens (login to confirmation) down to 2 to 3 steps, dashboard to Mini Cart
- Moved PIN redemption from a buried device-details CTA to a dashboard-level entry point, ahead of Straight Talk's DO launch, for the roughly 50% of customers who still use physical PINs
- Replaced a forced, separate plan-comparison screen with an in-flow filter for 7-day and multi-month plans on the refill PLP

---

## My Role

My scope was single-line refill and its refill-specific PLP in Sprint C, plus the step-up and step-down change-plan flows in Sprint D. The core tension throughout Sprint C: make refill faster without shortchanging the meaningful share of customers still on physical PINs, and absorb a brand-new forced-login requirement into a flow that used to ask for nothing at all.

What I specifically owned:

- Placed the PIN redemption entry point directly beneath "Pay Now" and "Review Plans & Perks" on the dashboard, based on internal usage data rather than DO's default digital-first assumptions
- Mapped the entire legacy refill journey end to end before designing a single screen, a method the team later reused to scope multi-line refill
- Adapted the outside agency's Shop PLP into a refill-specific PLP, adding a dropdown to filter 7-day and multi-month plans that the legacy flow had forced into a separate screen
- Designed the sticky, dynamically updating current-plan summary that anchors customers to what they have while they compare
- Recommended three dashboard entry points mapped to refill, change plan, and PIN redemption, timed to absorb a new forced-login requirement the business needed for attribution

---

## The Challenge

Straight Talk was moving onto Verizon's shared DO architecture, and refill was one of the first flows through the pipeline. There was no existing DO reference for a brand where physical PIN cards were still a primary payment method, so the redesign couldn't just inherit patterns built for other, more digitally-native brands. It had to work for a customer base that skewed older and less digital, on a fixed June deadline with two-week sprint cycles for review and approval.

---

## The Problem

**PIN redemption was nearly invisible, and the flow itself lost half its customers.** Buried inside device details, a small CTA for an action half of customers relied on, that then dropped them into a separate account-or-PIN screen with manual entry and a captcha. A 2025 Quantum Metrics study put conversion on that legacy screen at roughly 47.6%, a 52% drop-off, attributed to a mix of confusing UX and backend/API issues.

**Refill took eight screens.** Login, dashboard, plan list, perks, Auto Pay enrollment, cart, checkout, confirmation. Five of those sat between the dashboard and a finished refill, for a customer who usually just wanted to keep the plan they already had.

> 🖼️ **IMAGE: ST-DO-BA Flow Comparison 1600x1200**  
> Alt text: Eight legacy refill screens compared with the three-screen DO refill path  
> Caption: Legacy refill vs. the DO path. Eight screens down to 2 to 3 steps from the dashboard.

**No single entry point for refill.** Refill, plan changes, and PIN redemption each lived behind separate, buried sub-page CTAs.

**Plan comparison was a dead end.** No way to filter 7-day or multi-month plans in flow, just a forced separate screen, and 7-day plans were kept hidden despite strong performance.

**Customers couldn't tell what plan they had.** No persistent anchor once they started comparing options.

---

## Approach

**Map before you redesign.** I mapped the entire legacy refill journey end to end before touching a single screen. Refill wasn't one flow, it was several disconnected paths depending on entry point (nav, dashboard, device details), and the fastest way to find real savings was to lay all of them side by side rather than redesign each screen in isolation. That map is what turned a scattered, multi-page journey into 2 to 3 steps, and the same method carried over when the team scoped multi-line refill afterward.

**Design for the customer who's actually there, not the one DO assumed.** I placed PIN redemption directly on the dashboard, not folded into a secondary flow. DO's broader direction leaned digital-first, and other brands in the migration didn't carry the same PIN dependency. But internal data showed roughly half of Straight Talk's customers still redeem with physical cards, so building around an idealized, more digital customer would have buried a primary action for half the base. Nobody asked for that placement specifically; I proposed it based on the usage data rather than the flow assumptions carried over from the blueprint.

> 🖼️ **IMAGE: ST-DO-BA Dashboard 1600x1200**  
> Alt text: Legacy dashboard with no PIN option next to the DO dashboard with a Redeem Plan PIN module  
> Caption: Before: no PIN entry on the dashboard. After: Redeem Plan PIN sits right under Pay Now.

**Make a forced requirement do double duty.** The business needed a new login requirement for attribution tracking it never had in the legacy flow, which meant adding a step to a journey I was simultaneously trying to shorten. Instead of just bolting login onto the existing flow, I paired it with three clearly mapped dashboard entry points, one each for refill, change plan, and PIN redemption, so the extra step also clarified where customers should go instead of just slowing them down.

**Reuse the system, adjust for the job.** The refill PLP was built on top of the agency's existing Shop PLP rather than from scratch. Shopping for a new plan and refilling an existing one are different jobs, but the underlying components were sound. The real work was adjusting them: adding a dropdown to filter 7-day and multi-month plans that the legacy flow forced into a separate screen, and increasing 7-day plan visibility per a business call to promote it more broadly given how well it was performing.

> 🖼️ **IMAGE: ST-DO-BA Refill PLP 1600x1200**  
> Alt text: Legacy refill plan carousel next to the DO refill PLP with a plan duration dropdown  
> Caption: Before: one plan at a time in a carousel. After: the Shop PLP, adjusted for refill with a plan duration filter.

---

## The Solution

**Dashboard as the single entry point.** Three entry points mapped to refill, change plan, and PIN redemption, replacing scattered sub-page CTAs.

**PIN redemption surfaced on the dashboard.** Placed under "Pay Now" and "Review Plans & Perks" instead of buried in device details.

> 🖼️ **IMAGE: ST-DO-Dashboard 1600x1200**  
> Alt text: DO dashboard showing amount due, Pay Now, Review Plans & Perks, and the plan PIN module

**Single-line refill in 2 to 3 steps.** Full flow rebuilt from the ground-up journey map, dashboard straight through to Mini Cart.

> 🖼️ **IMAGE: ST-DO-BA Checkout 1600x1200**  
> Alt text: Four legacy checkout screens fanned out next to the single DO Mini Cart review screen  
> Caption: Perks, Auto Pay, cart, and checkout, folded into one review screen.

> 🖼️ **IMAGE: ST-DO-Mini Cart 1600x1200**  
> Alt text: DO Mini Cart review screen and its scrolled payment section

**Refill PLP with in-flow plan filtering.** A dropdown for 7-day and multi-month plans in place of a forced separate screen.

**Persistent current-plan summary.** A sticky, dynamically updating anchor at the bottom of the screen so customers never lose track of what they have.

> 🖼️ **IMAGE: ST-DO-Refill PLP 1600x1200**  
> Alt text: Three refill PLP states showing plan tabs, the plan duration dropdown, and the sticky selected-plan summary

---

## Impact

Straight Talk's DO refill flow hadn't launched at time of writing, so impact combines a confirmed legacy baseline with a benchmark from the first brand through the same migration:

- The legacy PIN redemption screen converted at roughly 47.6%, a 52% drop-off, per a 2025 Quantum Metrics study, the clearest, most measurable problem the redesign set out to fix
- Total Wireless saw refill completion rate climb from 45.6% (BAU) to 54% (DO), a +840 bps lift, after applying the same kind of end-to-end refill rebuild; Straight Talk is expected to see a comparable or stronger lift
- Single-line refill went from eight legacy screens to 2 to 3 steps, dashboard to Mini Cart, with perks, Auto Pay, cart, and checkout folded into one review screen
- PIN redemption moved from a buried device-details CTA to a dashboard-level placement, directly serving the roughly 50% of customers still redeeming with physical PIN cards
- The refill PLP replaced a forced, separate plan-comparison screen with a single in-flow dropdown, while also increasing visibility for 7-day plans per business direction
- The end-to-end mapping method used here became the reference approach the team applied to multi-line refill

*Sprint D (step-up and step-down change-plan flows) is still being detailed and will be added once that context comes in.*
