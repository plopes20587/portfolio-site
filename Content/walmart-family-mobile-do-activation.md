# Walmart Family Mobile DO Migration: Activation and Confirmation

> 🖼️ **WORK GRID THUMBNAIL: WFM DO Activation - Thumbnail 1842x870** (homepage card only, not on this page)

> 🖼️ **IMAGE: WFM-DO-CaseStudyHero**
> Alt text: Walmart Family Mobile activation steps and order confirmation page on tilted phones

## Overview

Someone who buys a prepaid phone at Walmart wants it working before they leave the parking lot. The old Walmart Family Mobile setup was a long page-by-page loop, and the confirmation page had half a dozen things competing with the one instruction that mattered. I designed single-line activation, edge cases included, and the confirmation page as Walmart Family Mobile moved onto Verizon's DO platform and picked up a new set of Connected Family plans.

---

## TL;DR

- Single-line activation covers branded phones, bring-your-own devices, eSIM, and physical SIM in one flow, with [X] edge cases mapped before engineering handoff
- The confirmation page opens with one instruction: restart your phone
- Phase 1 designs were handed to engineering in November 2026, with build starting in early 2027 and commercial launch set for June 2027. Results aren't in yet.

---

## My Role

I was one of several designers on the initiative. I owned single-line activation and the order confirmation page, and I'm now designing single-line refill. The tension in my part was simple: the business wanted the confirmation page to sell, and the customer needed it to say one thing.

**Core Contributions**

- Using the device IMEI to decide the activation path, so branded phone buyers never see a SIM choice they don't need
- Splitting bring-your-own-device activation into eSIM download or SIM kit order after a compatibility check
- Mapping every use case and edge case for single-line activation, not only the clean path
- Keeping promotional banners off the top of the confirmation page
- Collapsing SIM install instructions into accordions that engineering approved
- Hiding line-level details from guest users to meet CPNI privacy rules

---

## The Challenge

Walmart Family Mobile was moving from a standalone prepaid experience onto Verizon's DO platform, on a fixed engineering handoff in November 2026. At the same time, the team was launching Connected Family plans at $48.88 and $58.88, each with its own perks: a Walmart+ membership, Walmart Cash, a parental safety app, and free home internet on the higher tier. Activation had to carry those benefits without slowing down someone who just wanted a working phone. It also had to serve two kinds of device and two kinds of SIM, and the confirmation page had to satisfy marketing, content, legal, and engineering without losing the customer's next step.

---

## The Problem

**Activation was a long sequential loop.** The legacy flow ran about 25 pages once a customer set up several devices, and every page was another chance to quit before the phone worked. [Pat: how many pages was single-line on its own? Use that number if you have it.]

**Two hardware paths, one flow.** Branded phones ship with a SIM already paired to the device. Bring-your-own phones need a compatibility check and a SIM choice. One flow had to serve both without asking branded customers anything extra.

**Edge cases decided whether activation worked.** [Pat: add 2 or 3 specific ones, like a failed IMEI check, a port-in delay, or a SIM that won't register.]

**New plans added steps to a flow that was supposed to get shorter.** The $58.88 plan includes home internet, which depends on the customer's address, so activation needed a qualification check the old flow never had. Walmart Cash, AutoPay, and the safety app each wanted a moment too.

**The confirmation page had too many jobs.** Stakeholders asked for promo banners, cloud storage offers, reward prompts, router tips, and full eSIM install guides on one screen. The customer needed to restart their phone.

> 🖼️ **IMAGE: WFM-DO-BA Confirmation 1600x1200**
> Alt text: Earlier cluttered confirmation page next to the final version
> Caption: Before: competing blocks. After: one instruction, then everything else.

---

## Approach

**Let the hardware pick the path.** I used the IMEI as the fork. A branded phone has a SIM already paired to it, so the flow detects it and skips SIM selection. A bring-your-own phone gets a compatibility check first, then a choice between an instant eSIM download or a SIM kit by mail.

> 🖼️ **IMAGE: WFM-DO-Activation Paths 1600x1200**
> Alt text: Branded phone and bring-your-own device activation paths branching from IMEI entry

**Put each plan benefit where the customer can act on it.** Selecting the $58.88 plan triggers a home internet address check, with saved addresses one tap away, so customers learn whether the perk applies to them before they pay. [Pat: confirm you designed the address check.] The rest of the benefits wait until the phone works, and show up on the confirmation page.

**Treated "restart your phone" as job one.** Customer experience leadership set the principle that people should walk away with an activated phone. I turned it into a layout rule: the restart alert and order status own the top of the page, and nothing sits above them.

**Kept promos out of the top slot.** Promotional placements wanted the most visible spot on the page. I moved them into a lower container with the account setup tasks, and they disappear if the customer has already enrolled.

**Split what customers have from what they can do.** Perks already included in the plan, like the Walmart+ membership, sit in one container. Optional tasks, like AutoPay, sit in another. People could see what they'd paid for without mistaking it for an upsell.

**Hid the long instructions.** Physical SIM and eSIM setup steps are long and only half the customers need each. I put them in collapsible accordions, and engineering approved the pattern.

---

## The Solution

**One activation flow, two hardware paths.** IMEI detection routes branded phones straight through and sends bring-your-own phones to eSIM or SIM kit.

**Every outcome has a screen.** I mapped the use cases and edge cases so engineering handed off with states, not guesses. [Pat: confirm count.]

> 🖼️ **IMAGE: WFM-DO-Edge Cases 1600x1200**
> Alt text: Activation edge case states and their screens

**A confirmation page with a hierarchy.** Restart alert and receipt first. Included benefits second. Account setup tasks and offers third. Install steps collapsed at the bottom.

**Privacy built in.** Guest and unauthenticated views hide line-level identifiers, and router placement tips show only for new home internet activations, not routine refills.

> 🖼️ **IMAGE: WFM-DO-Confirmation 1600x1200**
> Alt text: Final confirmation page with restart alert, included benefits, account setup tasks, and collapsed install accordions

---

## Impact

This project hasn't launched, so there are no results to report. Engineering build starts in early 2027, and commercial launch is set for June 2027.

What I'll watch after launch: how many customers finish activation in one session, how many reach a working phone without contacting support, and how often customers open the SIM install accordions. [Pat: swap in real numbers once they exist.]
