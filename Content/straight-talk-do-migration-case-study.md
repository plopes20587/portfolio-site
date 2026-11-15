# Straight Talk DO Migration: Refill Flow

> 🖼️ **WORK GRID THUMBNAIL: ST DO Refill - Thumbnail 1842x870** (homepage card only, not on this page)

> 🖼️ **IMAGE: ST-DO-CaseStudyHero**  
> Alt text: Straight Talk refill dashboard, refill plan list, and Mini Cart on three tilted phones

## Overview

Half of Straight Talk's customers pay with a physical PIN card, and the old site hid that option inside device details. I redesigned single-line refill and its plan listing page for Straight Talk's move to Verizon's shared DO platform.

---

## TL;DR

- Refill went from 8 screens to 2 to 3 steps from the dashboard
- PIN redemption moved from a buried CTA to the dashboard, for the ~50% of customers who use PIN cards
- 7-day and multi-month plans filter in the plan list instead of on a separate screen

---

## My Role

I owned single-line refill and the refill plan listing page in Sprint C, plus the step-up and step-down change-plan flows in Sprint D, on web and responsive web. The job was making refill faster without losing the half of customers still on PIN cards, while adding a login step the old flow never had.

**Core Contributions**

- Where PIN redemption lived, moving it from device details to the dashboard
- A full map of the legacy refill journey, which showed what to cut and later scoped multi-line refill
- Three dashboard entry points (refill, change plan, redeem PIN) so the new forced login led somewhere useful
- A refill version of the agency's Shop PLP, with a plan duration filter for 7-day and multi-month plans
- A sticky summary that keeps the customer's current plan in view while they compare

---

## The Challenge

Straight Talk was moving to Verizon's shared DO platform on a fixed June deadline, with two-week sprints for review. None of the other DO brands depended on PIN cards, so I had no existing pattern to borrow for one of Straight Talk's most-used payment methods.

---

## The Problem

**PIN redemption lost half its customers.** The CTA sat inside device details and led to a separate screen with manual entry and a captcha. A 2025 Quantum Metrics study measured 47.6% conversion on that screen, a 52% drop-off, from a mix of UX and backend issues.

**Refill took eight screens.** Login, dashboard, plan list, perks, Auto Pay, cart, checkout, confirmation. Five of them stood between the dashboard and a finished refill, even for customers keeping the same plan.

> 🖼️ **IMAGE: ST-DO-BA Flow Comparison 1600x1200**  
> Alt text: Eight legacy refill screens compared with the three-screen DO refill path  
> Caption: Legacy refill vs. the DO path. Eight screens down to 2 to 3 steps from the dashboard.

**No single place to start.** Refill, plan changes, and PIN redemption each sat behind a different sub-page.

**No way to filter plans.** 7-day and multi-month plans lived on a separate screen, and 7-day plans stayed hidden despite strong performance.

**No clear current plan.** Once customers started comparing, they lost track of what they had.

---

## Approach

**Mapped the whole journey first.** Refill was several paths depending on where customers entered: nav, dashboard, or device details. Laying them side by side showed me which screens to cut, and got refill down to 2 to 3 steps.

**Designed for the PIN customer.** DO leaned digital-first and the other brands didn't rely on PIN cards. Straight Talk's data said half its customers did, so I proposed putting PIN redemption on the dashboard instead of in a secondary flow.

> 🖼️ **IMAGE: ST-DO-BA Dashboard 1600x1200**  
> Alt text: Legacy dashboard with no PIN option next to the DO dashboard with a Redeem Plan PIN module  
> Caption: Before: no PIN entry on the dashboard. After: Redeem Plan PIN sits right under Pay Now.

**Made forced login earn its place.** The business needed login for attribution, which added a step I was trying to remove. I paired it with three dashboard entry points (refill, change plan, redeem PIN) so customers land where they need to go.

**Reused the Shop PLP, adjusted for refill.** The agency's components held up, so I kept them. I added a plan duration dropdown for 7-day and multi-month plans, and gave 7-day plans more visibility after the business decided to promote them.

> 🖼️ **IMAGE: ST-DO-BA Refill PLP 1600x1200**  
> Alt text: Legacy refill plan carousel next to the DO refill PLP with a plan duration dropdown  
> Caption: Before: one plan at a time in a carousel. After: the Shop PLP, adjusted for refill with a plan duration filter.

---

## The Solution

**Dashboard as home base.** Three entry points: refill, change plan, redeem PIN.

**PIN under Pay Now.** Customers start PIN redemption from the dashboard instead of digging through device details.

> 🖼️ **IMAGE: ST-DO-Dashboard 1600x1200**  
> Alt text: DO dashboard showing amount due, Pay Now, Review Plans & Perks, and the plan PIN module

**Refill in 2 to 3 steps.** Dashboard, an optional plan change, then Mini Cart, with perks, Auto Pay, and payment on one review screen.

> 🖼️ **IMAGE: ST-DO-BA Checkout 1600x1200**  
> Alt text: Four legacy checkout screens fanned out next to the single DO Mini Cart review screen  
> Caption: Perks, Auto Pay, cart, and checkout, folded into one review screen.

> 🖼️ **IMAGE: ST-DO-Mini Cart 1600x1200**  
> Alt text: DO Mini Cart review screen and its scrolled payment section

**Plan duration filter.** 7-day and multi-month plans live in the same list as monthly.

**Sticky current-plan summary.** Always on screen, and it updates as customers switch plans.

> 🖼️ **IMAGE: ST-DO-Refill PLP 1600x1200**  
> Alt text: Three refill PLP states showing plan tabs, the plan duration dropdown, and the sticky selected-plan summary

---

## Impact

Straight Talk's DO refill flow hadn't launched at time of writing, so two numbers frame what to expect:

- **Baseline:** the legacy PIN screen converted at 47.6% (2025 Quantum Metrics study)
- **Benchmark:** Total Wireless, the first brand through the same migration, raised refill completion from 45.6% to 54% (+840 bps) after moving to DO. Straight Talk is expected to match or beat it.
- **Fewer steps:** 8 screens down to 2 to 3 from the dashboard
- **PIN access:** ~50% of customers now start redemption from the dashboard

*Sprint D (step-up and step-down change-plan flows) will be added once that context comes in.*
