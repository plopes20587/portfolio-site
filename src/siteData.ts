// Import case study images
import kfcBeforeImage1 from "./assets/images/kfc-pdp-redesign/kfcBeforeImage.png";
import kfcBeforeImage2 from "./assets/images/kfc-pdp-redesign/kfcBeforeImage2.png";
import kfcAfterSolution from "./assets/images/kfc-pdp-redesign/KFC after-solution.jpg";
import stAfterSolution from "./assets/images/verizon-straight-talk-7day/ST after-solution.png";
import stPrototypeVideo from "./assets/images/verizon-straight-talk-7day/ST-Prototype.mp4";
import stMobileMockup from "./assets/images/verizon-straight-talk-7day/ST-Mobile-Mockup.png";
import sgAfterSolution from "./assets/images/senegence-redesign/SeneGence after-solution.png";
import stDoFlowComparison from "./assets/images/verizon-straight-talk-DO/ST-DO-BA Flow Comparison 1600x1200.png";
import stDoBeforeAfterDashboard from "./assets/images/verizon-straight-talk-DO/ST-DO-BA Dashboard 1600x1200.png";
import stDoBeforeAfterRefillPlp from "./assets/images/verizon-straight-talk-DO/ST-DO-BA Refill PLP 1600x1200.png";
import stDoBeforeAfterCheckout from "./assets/images/verizon-straight-talk-DO/ST-DO-BA Checkout 1600x1200.png";
import stDoDashboard from "./assets/images/verizon-straight-talk-DO/ST-DO-Dashboard 1600x1200.png";
import stDoMiniCart from "./assets/images/verizon-straight-talk-DO/ST-DO-Mini Cart 1600x1200.png";
import stDoRefillPlp from "./assets/images/verizon-straight-talk-DO/ST-DO-Refill PLP 1600x1200.png";
import type { CaseStudy } from "./types";

// Contact email - centralized for easy updates
export const CONTACT_EMAIL = "mailto:design@patlopes.com";

export const siteMeta = {
  title: "Patrick Lopes · Senior Product Designer",
  description:
    "Senior product designer with more than 10 years designing consumer products, from checkout to plan choice, for brands like KFC, SeneGence, and Verizon. I own problems from first sketch to launch.",
  ogImage: "/og.png",
};

export const caseStudies: CaseStudy[] = [
  {
    // 1. Hero Section
    slug: "straight-talk-do-migration",
    title: "Straight Talk Digital Obsessed",
    blurb:
      "Rebuilding single-line refill for Straight Talk's move to Verizon's DO platform, from eight legacy screens to 2 to 3 steps.",
    tags: ["Checkout", "Subscription", "Platform Migration"],
    metrics: [
      {
        label: "conversion on the legacy PIN screen (2025 Quantum Metrics study)",
        value: "47.6%",
      },
      {
        label:
          "refill completion lift at Total Wireless, 45.6% to 54%, after moving to DO",
        value: "+840 bps",
      },
      {
        label: "steps from the dashboard, down from 8 screens",
        value: "2–3",
      },
      {
        label: "of customers now start PIN redemption from the dashboard",
        value: "~50%",
      },
    ],
    metricsSubtitle:
      "Straight Talk's DO refill flow hadn't launched at time of writing. The benchmark comes from Total Wireless, the first brand through the same migration, and Straight Talk is expected to match or beat it.",
    imageSections: [
      {
        placement: "after-problem",
        images: [
          {
            src: stDoFlowComparison,
            alt: "Eight legacy refill screens compared with the three-screen DO refill path",
            caption:
              "Legacy refill vs. the DO path. Eight screens down to 2 to 3 steps from the dashboard.",
          },
        ],
      },
      {
        placement: "after-solution",
        images: [
          {
            src: stDoDashboard,
            alt: "DO dashboard showing amount due, Pay Now, Review Plans & Perks, and the plan PIN module",
          },
          {
            src: stDoBeforeAfterCheckout,
            alt: "Four legacy checkout screens fanned out next to the single DO Mini Cart review screen",
            caption:
              "Perks, Auto Pay, cart, and checkout, folded into one review screen.",
          },
          {
            src: stDoMiniCart,
            alt: "DO Mini Cart review screen and its scrolled payment section",
          },
          {
            src: stDoRefillPlp,
            alt: "Three refill PLP states showing plan tabs, the plan duration dropdown, and the sticky selected-plan summary",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Senior Product Designer",
    client: "Straight Talk (Verizon Value Organization)",
    timeline: "Two-week sprint cycles · Fixed June deadline",
    platform: "Web, Responsive Web",

    // 3. TL;DR
    tldr: [
      "Refill went from 8 screens to 2 to 3 steps from the dashboard",
      "PIN redemption moved from a buried CTA to the dashboard, for the ~50% of customers who use PIN cards",
      "7-day and multi-month plans filter in the plan list instead of on a separate screen",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I owned single-line refill and the refill plan listing page in Sprint C, plus the step-up and step-down change-plan flows in Sprint D, on web and responsive web. The job was making refill faster without losing the half of customers still on PIN cards, while adding a login step the old flow never had.",
    coreContributions: [
      "Where PIN redemption lived, moving it from device details to the dashboard",
      "A full map of the legacy refill journey, which showed what to cut and later scoped multi-line refill",
      "Three dashboard entry points (refill, change plan, redeem PIN) so the new forced login led somewhere useful",
      "A refill version of the agency's Shop PLP, with a plan duration filter for 7-day and multi-month plans",
      "A sticky summary that keeps the customer's current plan in view while they compare",
    ],

    // 5. The Challenge
    challenge:
      "Straight Talk was moving to Verizon's shared DO platform on a fixed June deadline, with two-week sprints for review. None of the other DO brands depended on PIN cards, so I had no existing pattern to borrow for one of Straight Talk's most-used payment methods.",

    // 6. The Problem
    problemBreakdown: [
      {
        icon: "target",
        title: "PIN Redemption Lost Half Its Customers",
        description:
          "The CTA sat inside device details and led to a separate screen with manual entry and a captcha. A 2025 Quantum Metrics study measured 47.6% conversion on that screen, a 52% drop-off, from a mix of UX and backend issues.",
      },
      {
        icon: "chart",
        title: "Refill Took Eight Screens",
        description:
          "Login, dashboard, plan list, perks, Auto Pay, cart, checkout, confirmation. Five of them stood between the dashboard and a finished refill, even for customers keeping the same plan.",
      },
      {
        icon: "shield",
        title: "No Single Place to Start",
        description:
          "Refill, plan changes, and PIN redemption each sat behind a different sub-page.",
      },
      {
        icon: "lightning",
        title: "No Way to Filter Plans",
        description:
          "7-day and multi-month plans lived on a separate screen, and 7-day plans stayed hidden despite strong performance.",
      },
      {
        icon: "alert",
        title: "No Clear Current Plan",
        description:
          "Once customers started comparing, they lost track of what they had.",
      },
    ],

    // 7. Approach
    approach: [
      {
        title: "Mapped the whole journey first",
        paragraphs: [
          "Refill was several paths depending on where customers entered: nav, dashboard, or device details. Laying them side by side showed me which screens to cut, and got refill down to 2 to 3 steps.",
        ],
      },
      {
        title: "Designed for the PIN customer",
        paragraphs: [
          "DO leaned digital-first and the other brands didn't rely on PIN cards. Straight Talk's data said half its customers did, so I proposed putting PIN redemption on the dashboard instead of in a secondary flow.",
        ],
        image: {
          src: stDoBeforeAfterDashboard,
          alt: "Legacy dashboard with no PIN option next to the DO dashboard with a Redeem Plan PIN module",
          caption:
            "Before: no PIN entry on the dashboard. After: Redeem Plan PIN sits right under Pay Now.",
        },
      },
      {
        title: "Made forced login earn its place",
        paragraphs: [
          "The business needed login for attribution, which added a step I was trying to remove. I paired it with three dashboard entry points (refill, change plan, redeem PIN) so customers land where they need to go.",
        ],
      },
      {
        title: "Reused the Shop PLP, adjusted for refill",
        paragraphs: [
          "The agency's components held up, so I kept them. I added a plan duration dropdown for 7-day and multi-month plans, and gave 7-day plans more visibility after the business decided to promote them.",
        ],
        image: {
          src: stDoBeforeAfterRefillPlp,
          alt: "Legacy refill plan carousel next to the DO refill PLP with a plan duration dropdown",
          caption:
            "Before: one plan at a time in a carousel. After: the Shop PLP, adjusted for refill with a plan duration filter.",
        },
      },
    ],

    // 8. The Solution
    solution:
      "Refill in 2 to 3 steps: dashboard, an optional plan change, then Mini Cart, with perks, Auto Pay, and payment on one review screen. A sticky current-plan summary stays on screen and updates as customers switch plans.",
    solutionCards: [
      {
        icon: "target",
        title: "Dashboard as Home Base",
        description: "Three entry points: refill, change plan, redeem PIN.",
      },
      {
        icon: "shield",
        title: "PIN Under Pay Now",
        description:
          "Customers start PIN redemption from the dashboard instead of digging through device details.",
      },
      {
        icon: "lightning",
        title: "Plan Duration Filter",
        description:
          "7-day and multi-month plans live in the same list as monthly.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "walmart-family-mobile-do-migration",
    title: "Walmart Family Mobile Digital Obsessed",
    blurb:
      "Designing single-line activation and the order confirmation page for Walmart Family Mobile's move to Verizon's DO platform, so customers leave with a working phone.",
    tags: ["Retail Partnership", "Onboarding", "Platform Migration"],
    // No metrics yet: the project hasn't launched
    metricsSubtitle:
      "This project hasn't launched, so there are no results to report. Engineering build starts in early 2027, and commercial launch is set for June 2027. After launch I'll watch how many customers finish activation in one session, how many reach a working phone without contacting support, and how often customers open the SIM install accordions.",

    // 2. Project Metadata
    role: "Senior Product Designer",
    client: "Walmart Family Mobile (Verizon Value Organization)",
    timeline: "Phase 1 handoff Nov 2026 · Launch June 2027",
    platform: "Web, Responsive Web",

    // 3. TL;DR
    tldr: [
      "Single-line activation covers branded phones, bring-your-own devices, eSIM, and physical SIM in one flow, with edge cases mapped before engineering handoff",
      "The confirmation page opens with one instruction: restart your phone",
      "Phase 1 designs were handed to engineering in November 2026, with build starting in early 2027 and commercial launch set for June 2027. Results aren't in yet.",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I was one of several designers on the initiative. I owned single-line activation and the order confirmation page, and I'm now designing single-line refill. The tension in my part was simple: the business wanted the confirmation page to sell, and the customer needed it to say one thing.",
    coreContributions: [
      "Using the device IMEI to decide the activation path, so branded phone buyers never see a SIM choice they don't need",
      "Splitting bring-your-own-device activation into eSIM download or SIM kit order after a compatibility check",
      "Mapping every use case and edge case for single-line activation, not only the clean path",
      "Keeping promotional banners off the top of the confirmation page",
      "Collapsing SIM install instructions into accordions that engineering approved",
      "Hiding line-level details from guest users to meet CPNI privacy rules",
    ],

    // 5. The Challenge
    challenge:
      "Walmart Family Mobile was moving from a standalone prepaid experience onto Verizon's DO platform, on a fixed engineering handoff in November 2026. At the same time, the team was launching Connected Family plans at $48.88 and $58.88, each with its own perks: a Walmart+ membership, Walmart Cash, a parental safety app, and free home internet on the higher tier. Activation had to carry those benefits without slowing down someone who just wanted a working phone. It also had to serve two kinds of device and two kinds of SIM, and the confirmation page had to satisfy marketing, content, legal, and engineering without losing the customer's next step.",

    // 6. The Problem
    problemBreakdown: [
      {
        title: "Activation Was a Long Sequential Loop",
        description:
          "The legacy flow ran about 25 pages once a customer set up several devices, and every page was another chance to quit before the phone worked.",
      },
      {
        title: "Two Hardware Paths, One Flow",
        description:
          "Branded phones ship with a SIM already paired to the device. Bring-your-own phones need a compatibility check and a SIM choice. One flow had to serve both without asking branded customers anything extra.",
      },
      {
        title: "Edge Cases Decided Whether Activation Worked",
        description:
          "The clean path was the easy part. Whether a customer left with a working phone depended on what happened when a step didn't go as planned.",
      },
      {
        title: "New Plans Added Steps",
        description:
          "The $58.88 plan includes home internet, which depends on the customer's address, so activation needed a qualification check the old flow never had. Walmart Cash, AutoPay, and the safety app each wanted a moment too.",
      },
      {
        title: "The Confirmation Page Had Too Many Jobs",
        description:
          "Stakeholders asked for promo banners, cloud storage offers, reward prompts, router tips, and full eSIM install guides on one screen. The customer needed to restart their phone.",
      },
    ],

    // 7. Approach
    approach: [
      {
        title: "Let the hardware pick the path",
        paragraphs: [
          "I used the IMEI as the fork. A branded phone has a SIM already paired to it, so the flow detects it and skips SIM selection. A bring-your-own phone gets a compatibility check first, then a choice between an instant eSIM download or a SIM kit by mail.",
        ],
      },
      {
        title: "Put each plan benefit where the customer can act on it",
        paragraphs: [
          "Selecting the $58.88 plan triggers a home internet address check, with saved addresses one tap away, so customers learn whether the perk applies to them before they pay. The rest of the benefits wait until the phone works, and show up on the confirmation page.",
        ],
      },
      {
        title: "Treated \"restart your phone\" as job one",
        paragraphs: [
          "Customer experience leadership set the principle that people should walk away with an activated phone. I turned it into a layout rule: the restart alert and order status own the top of the page, and nothing sits above them.",
        ],
      },
      {
        title: "Kept promos out of the top slot",
        paragraphs: [
          "Promotional placements wanted the most visible spot on the page. I moved them into a lower container with the account setup tasks, and they disappear if the customer has already enrolled.",
        ],
      },
      {
        title: "Split what customers have from what they can do",
        paragraphs: [
          "Perks already included in the plan, like the Walmart+ membership, sit in one container. Optional tasks, like AutoPay, sit in another. People could see what they'd paid for without mistaking it for an upsell.",
        ],
      },
      {
        title: "Hid the long instructions",
        paragraphs: [
          "Physical SIM and eSIM setup steps are long and only half the customers need each. I put them in collapsible accordions, and engineering approved the pattern.",
        ],
      },
    ],

    // 8. The Solution
    solution:
      "A confirmation page with a hierarchy: restart alert and receipt first, included benefits second, account setup tasks and offers third, install steps collapsed at the bottom. Privacy is built in. Guest and unauthenticated views hide line-level identifiers, and router placement tips show only for new home internet activations, not routine refills.",
    solutionCards: [
      {
        icon: "target",
        title: "One Flow, Two Hardware Paths",
        description:
          "IMEI detection routes branded phones straight through and sends bring-your-own phones to eSIM or SIM kit.",
      },
      {
        icon: "shield",
        title: "Every Outcome Has a Screen",
        description:
          "I mapped the use cases and edge cases so engineering handed off with states, not guesses.",
      },
      {
        icon: "lightning",
        title: "Restart Comes First",
        description:
          "The restart instruction and order status own the top of the confirmation page. Everything else sits below.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "senegence-redesign",
    title: "SeneGence",
    blurb:
      "Redesigning an e-commerce platform for customers and distributors, simplifying navigation, product discovery, and checkout across web and mobile.",
    tags: ["Full Funnel", "DTC E-Commerce", "Redesign"],
    metrics: [
      { label: "conversions within 6 months", value: "80K+" },
      { label: "in revenue within 6 months of launch", value: "$7M+" },
      { label: "from top-performing product", value: "$540K" },
    ],
    imageSections: [
      {
        placement: "after-solution",
        images: [
          {
            src: sgAfterSolution,
            alt: "SeneGence redesigned checkout experience showing a streamlined cart summary, clear pricing, and confident purchase confirmation",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Senior Product Designer, Project Lead",
    client: "SeneGence International",
    timeline: "6 months",
    platform: "E-Commerce Web & Mobile",

    // 3. TL;DR
    tldr: [
      "80K+ conversions within six months of launch",
      "$7M+ in revenue over the same period, including $540K from the most popular product",
      "Improved consistency across devices",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I led the redesign of SeneGence's e-commerce platform for customers and distributors, simplifying navigation, product discovery, and checkout across web and mobile. I collaborated with stakeholders, developers, and the marketing team, and removed checkout friction to drive measurable business results.",
    coreContributions: [
      "Reorganized product hierarchy and navigation",
      "Improved product pages for clarity and scannability",
      "Built reusable components for consistency",
      "Created responsive patterns for cross-device experience",
    ],

    // 5. The Challenge
    challenge:
      "The existing site made it difficult for customers to browse products, understand differences, and complete purchases efficiently.",

    // 6. The Problem
    problemBreakdown: [
      {
        title: "Difficult Product Discovery",
        description:
          "Customers struggled to find products due to poor navigation structure and overwhelming category pages.",
      },
      {
        title: "Unclear Product Information",
        description:
          "Product pages lacked clear differentiation, making it hard for customers to understand what they were buying.",
      },
      {
        title: "Inconsistent Experience",
        description:
          "The site lacked visual consistency across pages, creating friction and reducing trust during the purchase flow.",
      },
    ],

    // 8. The Solution
    solution:
      "The redesigned experience introduced a clearer structure with improved navigation, better product presentation, and consistent components across all devices.",
    solutionCards: [
      {
        icon: "target",
        title: "Scalable Navigation System",
        description:
          "A reorganized product hierarchy that makes browsing intuitive and helps customers find what they need quickly.",
      },
      {
        icon: "shield",
        title: "Improved Product Pages",
        description:
          "Clearer product presentation with better imagery, descriptions, and comparison features.",
      },
      {
        icon: "lightning",
        title: "Reusable Component Library",
        description:
          "A consistent design system that ensures visual coherence and speeds up future development.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "kfc-pdp-redesign",
    title: "KFC",
    blurb:
      "Simplifying the product detail page to reduce friction in the ordering flow, making customization faster and clearer without disrupting familiar patterns.",
    tags: ["Product Page", "Food Ordering", "User Research"],
    metrics: [
      {
        label: "task success rate across all platforms",
        value: "88%",
      },
      {
        label: "reduction in average task completion time",
        value: "20%",
      },
      {
        label: "improvement in usability in testing",
        value: "40%",
      },
      {
        label: "of participants reported higher satisfaction",
        value: "90%",
      },
    ],
    imageSections: [
      {
        placement: "after-problem",
        images: [
          {
            src: kfcBeforeImage1,
            alt: "KFC mobile view showing image taking over entire screen real estate",
          },
          {
            src: kfcBeforeImage2,
            alt: "KFC mobile view showing repetitive sauce selection sections",
          },
        ],
      },
      {
        placement: "after-solution",
        images: [
          {
            src: kfcAfterSolution,
            alt: "KFC Mobile Mockup showing the redesigned product detail page",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Supporting Product Designer, Research and Testing",
    client: "KFC (via Photon)",
    timeline: "6 months",
    platform: "Desktop, Mobile Web, App",

    // 3. TL;DR
    tldr: [
      "88% task success across platforms in usability testing",
      "Reduced average task completion time by 20%",
      "Improved usability by 40% in testing",
      "I ran the research and unmoderated usability testing behind the redesign",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I was a supporting product designer on the product detail page and customization redesign. I ran the user research and unmoderated usability testing, working with the design team, product managers, and engineers. My focus was understanding where customers struggled and checking whether the changes worked.",
    coreContributions: [
      "Synthesized app store reviews, chatbot logs, and customer feedback to find where customers struggled",
      "Ran unmoderated usability testing across desktop, mobile web, and app",
      "Turned findings into proposed design improvements and presented them to stakeholders",
    ],

    // 5. The Challenge
    challenge:
      "New meal options and customization made the product detail page harder to use when customers needed clarity. Feedback highlighted three issues that slowed decision-making.",

    // 6. The Problem
    problemBreakdown: [
      {
        title: "Overwhelming Layout on Mobile",
        description:
          "The product image took over the mobile screen, pushing meal details and options below the fold.",
      },
      {
        title: "Fragmented Customization Flow",
        description:
          "Sauce choices were split across repeated sections, so customers made the same kind of choice more than once.",
      },
      {
        title: "Unclear Feedback Before Checkout",
        description:
          "Users struggled to understand their selections before checkout, causing confusion and drop-off.",
      },
    ],

    // 7. Design Principles
    designPrinciples: [
      {
        icon: "sparkle-cursor",
        title: "Reduce decision friction",
        description:
          "Every extra step between picking a meal and checking out was a chance to drop off, so each one had to earn its place.",
      },
      {
        icon: "arrow-up-circle",
        title: "Surface key choices earlier",
        description:
          "Customization options moved up the page so customers could see what they could change before scrolling.",
      },
      {
        icon: "layout-grid",
        title: "Preserve familiar patterns",
        description:
          "Customers already knew how KFC ordering worked, so the redesign kept the familiar patterns and fixed what got in the way.",
      },
      {
        icon: "mobile",
        title: "Optimize for mobile first",
        description:
          "Mobile was where the layout broke down, so key options and the price had to fit on the first screen.",
      },
    ],

    // 8. The Solution
    solution:
      "Instead of introducing new features, the solution focused on a targeted set of changes designed to remove friction while maintaining consistency with existing patterns.",
    solutionCards: [
      {
        icon: "target",
        title: "A More Balanced Mobile Layout",
        description:
          "The layout improved by reducing image dominance and highlighting details.",
      },
      {
        icon: "shield",
        title: "Simplified Customization in One Place",
        description:
          "Customization options are now clearer, enabling users to select without repeating steps.",
      },
      {
        icon: "lightning",
        title: "Clearer Feedback While Ordering",
        description:
          "A stronger visual hierarchy improved feedback, making it easier for users to review selections before checkout.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "verizon-straight-talk-7day",
    title: "Straight Talk",
    blurb:
      "A short-term plan for prepaid customers a few days short of payday, framed as a bridge rather than a downgrade, so they could stay connected without committing to a full monthly plan.",
    tags: ["Retention", "Subscription", "New Product Launch"],
    metrics: [
      {
        label: "bridge plan redemptions in the first three months",
        value: "~97K",
      },
      {
        label: "unique customers redeemed at least one plan",
        value: "41K+",
      },
      {
        label:
          "plans per customer on average, a strong signal of recurring need",
        value: "2.3",
      },
      {
        label: "of redemptions were the higher-tier Silver bridge plan",
        value: "73%",
      },
    ],
    metricsSubtitle:
      "Launched July 2025. Results cover the first three months, through late September.",
    imageSections: [
      {
        placement: "after-problem",
        images: [
          {
            src: stPrototypeVideo,
            alt: "Mobile prototype walking through the Straight Talk 7-Day Bridge Plan flow",
            caption:
              "Mobile prototype of the 7-day Bridge Plan selection and checkout flow",
            type: "video",
          },
        ],
      },
      {
        layout: "single",
        placement: "after-process",
        customPadding: "px-24 pt-0 pb-80 md:px-60",
        imageMaxWidth: "max-w-[1146px]",
        images: [
          {
            src: stMobileMockup,
            alt: "Final mobile presentation mockup of the Straight Talk 7-Day Bridge Plan experience",
            caption: "Final mobile design of the 7-day Bridge Plan experience",
          },
        ],
      },
      {
        placement: "after-solution",
        images: [
          {
            src: stAfterSolution,
            alt: "Straight Talk 7-Day Bridge Plan interface showing the plan selection and checkout flow",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Senior Product Designer",
    client: "Straight Talk (Verizon Value Organization)",
    timeline: "Multi-phase rollout · Launched July 2025",
    platform: "Web, Responsive Web",

    // 3. TL;DR
    tldr: [
      "Nearly 97K bridge plan redemptions in the first three months",
      "Over 41K unique customers, with strong repeat usage",
      "2.3 bridge plans per customer on average, a clear signal of recurring need",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I owned the UX design on web and responsive web, from framing the problem through post-launch validation. The plan had to be findable for the people who needed it and easy to ignore for everyone else. Most of my decisions came back to that balance.",
    coreContributions: [
      "Where the bridge plan lived on the refill page, so it served the right customers without deprioritizing the primary plans",
      "Holding the line on legally required broadband labels when there was pressure to move them",
      "An upsell path pointing eligible customers toward a full 30-day plan once they were back on their feet",
      "Rebuilding the flow on current design system components when the existing designs were out of date",
    ],

    // 5. The Challenge
    challenge:
      "When customers could not refill on time, the flow gave them two bad options: pay for a full month or lose service. The business wanted to offer relief, but not advertise a cheaper weekly plan that could pull revenue from its core monthly plans. The plan had to exist without being promoted. That constraint shaped everything.",

    // 6. The Problem
    problemBreakdown: [
      {
        title: "No Short-Term Option",
        description:
          "Nothing sat between a full monthly plan and losing service. All or nothing.",
      },
      {
        title: "Eligibility and Pricing Were Hard to Explain",
        description:
          "Who qualified, what it cost, and what happened after the plan ended were all easy to get wrong. Ambiguity meant drop-off.",
      },
      {
        title: "Present, But Not Promoted",
        description:
          "The plan had to be there for the customers who needed it without competing with the primary plans.",
      },
    ],

    // 7. Approach
    approach: [
      {
        title: "Placing a plan the business did not want to promote",
        paragraphs: [
          "I put the bridge plan in an accordion beneath the current plans. Collapsed by default, so it did not compete with the monthly options the business depended on. Present and reachable, so the customers who needed it could still find it.",
          "That was the whole tension. Too high on the page and it pulled focus from the primary plans. Too low and the people in a bind would never see it. The accordion held both goals at once: available, but not promoted.",
        ],
      },
      {
        title: "Getting to a source of truth",
        paragraphs: [
          "The existing brand designs were out of date, and I had no clean access to production or a current component library. So I rebuilt the flow on current design system components, cross-referencing recent work from other designers on the brand to confirm what was live. Not glamorous, but it was the difference between a prototype that matched reality and one that only looked right in Figma.",
        ],
      },
      {
        title: "Holding the line on legal",
        paragraphs: [
          "Broadband labels were legally required on the plan screen, and there was pressure to move them off the main view. I kept them where they belonged. Not fun to make, but the kind of call that keeps a feature shippable.",
        ],
      },
      {
        title: "Proposing a next step",
        paragraphs: [
          "The bridge solved the immediate gap but left an obvious question: what happens after? I proposed an upsell pointing eligible customers toward a full 30-day plan once they were stable again. It framed the bridge as temporary relief with a path forward, not a step down. Immediate buy-in.",
        ],
      },
    ],

    // 8. The Solution
    solution:
      "The 7-day Bridge Plan introduced a short-term option that allowed eligible customers to maintain service without committing to a full monthly plan.",
    solutionCards: [
      {
        icon: "target",
        title: "A Short-Term Plan, Placed With Intent",
        description:
          "An affordable, time-bound way to stay connected, tucked in an accordion beneath the primary plans so it stayed available without competing with them.",
      },
      {
        icon: "shield",
        title: "Eligibility and Pricing Customers Could Parse",
        description:
          "Plan details in plain language: who qualified, the weekly cost, and what happened when the plan ended. Fewer surprises, fewer drop-offs.",
      },
      {
        icon: "lightning",
        title: "A Path Back to a Full Plan",
        description:
          "An upsell pointed eligible customers toward a 30-day plan once they were stable, framing the bridge as recovery rather than a permanent downgrade.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "cellebrite-website",
    title: "Cellebrite",
    blurb:
      "Redesigning a dense B2B marketing site, restructuring content hierarchy and navigation so enterprise users could understand complex forensics offerings and find what they needed.",
    tags: ["Acquisition", "B2B SaaS", "Design System"],
    metrics: [
      { label: "increase in page views", value: "26%" },
      { label: "reduction in bounce rate", value: "62%" },
    ],

    // 2. Project Metadata
    role: "UI/UX Designer",
    client: "Cellebrite",
    timeline: "4 months",
    platform: "Desktop, Mobile Web",

    // 3. TL;DR
    tldr: [
      "Increased page views by 26%",
      "Reduced bounce rate by 62%",
      "Improved content clarity and navigation",
      "Introduced a scalable design system that kept pages consistent",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I redesigned Cellebrite's corporate website, refining content hierarchy and navigation to simplify complex product information. I ran stakeholder workshops and usability tests, and worked with product marketing, content strategists, and developers to create a clearer, more navigable site structure.",
    coreContributions: [
      "Reorganized content hierarchy for clarity",
      "Simplified layouts and reduced visual noise",
      "Created clearer paths to key information",
      "Improved messaging clarity across pages",
      "Introduced a scalable design system that simplified future updates",
    ],

    // 5. The Challenge
    challenge:
      "The website had grown cluttered over time, making it hard for visitors to quickly understand the product offerings.",

    // 6. The Problem
    problemBreakdown: [
      {
        title: "Cluttered Information Architecture",
        description:
          "Years of content additions had created a confusing site structure that made it difficult for visitors to find what they needed.",
      },
      {
        title: "Complex Product Messaging",
        description:
          "Technical product descriptions were difficult to understand, causing visitors to leave before grasping the value proposition.",
      },
      {
        title: "Poor Visual Hierarchy",
        description:
          "Pages lacked clear focal points and calls to action, leading to high bounce rates and low engagement.",
      },
    ],

    // 8. The Solution
    solution:
      "The redesigned website introduced a clearer structure with improved content hierarchy and simplified layouts that made information easier to find and understand.",
    solutionCards: [
      {
        icon: "target",
        title: "Reorganized Content Hierarchy",
        description:
          "A streamlined site structure that guides visitors to relevant information quickly and intuitively.",
      },
      {
        icon: "shield",
        title: "Simplified Page Layouts",
        description:
          "Cleaner designs with reduced visual noise that help visitors focus on key messages.",
      },
      {
        icon: "lightning",
        title: "Clearer Paths to Information",
        description:
          "Improved navigation and CTAs that make it easy for visitors to find what they need.",
      },
    ],
  },
];

export const footerCta = {
  headline: "Let's Connect",
  body: "Hiring a senior product designer, or have a project in mind? Send me an email. I'm open to remote roles and happy to talk shop.",
  action: { label: "Email me", href: CONTACT_EMAIL },
};
