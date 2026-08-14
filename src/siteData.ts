// Import case study images
import kfcBeforeImage1 from "./assets/images/kfc-pdp-redesign/kfcBeforeImage.png";
import kfcBeforeImage2 from "./assets/images/kfc-pdp-redesign/kfcBeforeImage2.png";
import kfcAfterSolution from "./assets/images/kfc-pdp-redesign/KFC after-solution.jpg";
import stAfterSolution from "./assets/images/verizon-straight-talk-7day/ST after-solution.png";
import stPrototypeVideo from "./assets/images/verizon-straight-talk-7day/ST-Prototype.mp4";
import stMobileMockup from "./assets/images/verizon-straight-talk-7day/ST-Mobile-Mockup.png";
import sgAfterSolution from "./assets/images/senegence-redesign/SeneGence after-solution.png";

export type ImageItem = {
  src: string;
  alt: string;
  caption?: string;
  type?: "image" | "video";
};

export type ImageSection = {
  sectionLabel?: string;
  heading?: string;
  layout?: "single" | "side-by-side" | "grid";
  images: ImageItem[];
  placement:
    | "after-problem"
    | "after-process"
    | "after-solution"
    | "before-results";
  customPadding?: string;
  imageMaxWidth?: string;
};

export type ProblemBreakdownItem = {
  icon: "target" | "shield" | "lightning" | "alert" | "chart" | "users";
  title: string;
  description: string;
};

export type DesignPrinciple = {
  icon: string;
  title: string;
  description: string;
};

export type ApproachStep = {
  title: string;
  /** Each string renders as its own paragraph */
  paragraphs: string[];
};

export type SolutionCard = {
  icon: "target" | "shield" | "lightning";
  title: string;
  description: string;
};

export type CaseStudy = {
  // 1. Hero Section
  slug: string;
  title: string;
  blurb: string;
  tags?: string[];
  metrics?: { label: string; value: string }[];
  // Optional context line shown above the metrics row in SolutionSection.
  // Omit it and no subtitle renders for that case study.
  metricsSubtitle?: string;
  imageSections?: ImageSection[];

  // 2. Project Metadata
  role?: string;
  client?: string;
  timeline?: string;
  platform?: string;

  // 3. TL;DR
  tldr?: string[];

  // 4. My Role + Core Contributions
  roleDescription?: string;
  coreContributions?: string[];

  // 5. The Challenge
  challenge?: string;

  // 6. The Problem
  problemBreakdown?: ProblemBreakdownItem[];

  // 7. Approach (replaces Design Principles as case studies are rewritten)
  approach?: ApproachStep[];

  // 7b. Design Principles (legacy — remove once all case studies use Approach)
  designPrinciples?: DesignPrinciple[];

  // 8. The Solution
  solution?: string;
  solutionCards?: SolutionCard[];
};

// Contact email - centralized for easy updates
const CONTACT_EMAIL = "mailto:design@patlopes.com";

export const siteMeta = {
  title: "Patrick Lopes · Senior Product Designer",
  description:
    "Senior Product Designer focused on e-commerce and digital experiences. Crafting product pages, checkout flows, and customer journeys with clarity and a calm layer of AI support.",
  ogImage: "/og.png",
};

export const caseStudies: CaseStudy[] = [
  {
    // 1. Hero Section
    slug: "verizon-straight-talk-7day",
    title: "Straight Talk",
    blurb:
      "A short-term plan for prepaid customers a few days short of payday, framed as a bridge rather than a downgrade, so they could stay connected without committing to a full monthly plan.",
    tags: ["B2C", "eCommerce", "Customer Journeys"],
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
        sectionLabel: "PROTOTYPE",
        heading: "The Bridge Plan in Motion",
        layout: "single",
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
        sectionLabel: "THE SOLUTION",
        heading: "The Bridge Plan Experience",
        layout: "single",
        placement: "after-solution",
        images: [
          {
            src: stAfterSolution,
            alt: "Straight Talk 7-Day Bridge Plan interface showing the plan selection and checkout flow",
            caption:
              "The bridge plan experience provides clear eligibility, pricing, and next-step messaging across all channels",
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
        icon: "target",
        title: "No Short-Term Option",
        description:
          "Nothing sat between a full monthly plan and losing service. All or nothing.",
      },
      {
        icon: "shield",
        title: "Eligibility and Pricing Were Hard to Explain",
        description:
          "Who qualified, what it cost, and what happened after the plan ended were all easy to get wrong. Ambiguity meant drop-off.",
      },
      {
        icon: "lightning",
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
    slug: "straight-talk-do-migration",
    title: "Straight Talk Digital Obsessed",
    blurb:
      "Rebuilding single-line refill for Straight Talk's move to Verizon's unified DO platform, turning a scattered, multi-page legacy flow with no clear entry point into a 2 to 3 step journey from dashboard to Mini Cart.",
    tags: ["B2C", "eCommerce", "Platform Migration"],
    metrics: [
      {
        label:
          "conversion on the legacy PIN redemption screen, a 52% drop-off, per a 2025 Quantum Metrics study",
        value: "~47.6%",
      },
      {
        label:
          "steps from dashboard to Mini Cart, down from a scattered multi-page legacy flow",
        value: "2–3",
      },
      {
        label:
          "of customers still redeem with physical PIN cards, now served by a dashboard-level entry point",
        value: "~50%",
      },
      {
        label:
          "refill completion lift at Total Wireless, the first brand through the same DO rebuild",
        value: "+840 bps",
      },
    ],
    metricsSubtitle:
      "Straight Talk's DO refill flow hadn't launched at time of writing, so impact combines a confirmed legacy baseline with a benchmark from Total Wireless, the first brand through the same migration, with a comparable or stronger lift expected.",

    // 2. Project Metadata
    role: "Senior Product Designer",
    client: "Straight Talk (Verizon Value Organization)",
    timeline: "Two-week sprint cycles · Fixed June deadline",
    platform: "Web, Responsive Web",

    // 3. TL;DR
    tldr: [
      "Cut single-line refill from a scattered, multi-page legacy flow down to 2 to 3 steps, dashboard to Mini Cart",
      "Moved PIN redemption from a buried device-details CTA to a dashboard-level entry point for the ~50% of customers still using physical PINs",
      "Replaced a forced, separate plan-comparison screen with an in-flow filter for 7-day and multi-month plans on the refill PLP",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "My scope was single-line refill and its refill-specific PLP in Sprint C, plus the step-up and step-down change-plan flows in Sprint D. The core tension throughout Sprint C: make refill faster without shortchanging the meaningful share of customers still on physical PINs, and absorb a brand-new forced-login requirement into a flow that used to ask for nothing at all.",
    coreContributions: [
      'Placed the PIN redemption entry point directly beneath "Pay Now" and "Review Plans & Perks" on the dashboard, based on internal usage data rather than DO\'s default digital-first assumptions',
      "Mapped the entire legacy refill journey end to end before designing a single screen, a method the team later reused to scope multi-line refill",
      "Adapted the outside agency's Shop PLP into a refill-specific PLP, adding a dropdown to filter 7-day and multi-month plans that the legacy flow had forced into a separate screen",
      "Designed the sticky, dynamically updating current-plan summary that anchors customers to what they have while they compare",
      "Recommended three dashboard entry points mapped to refill, change plan, and PIN redemption, timed to absorb a new forced-login requirement the business needed for attribution",
    ],

    // 5. The Challenge
    challenge:
      "Straight Talk was moving onto Verizon's shared DO architecture, and refill was one of the first flows through the pipeline. There was no existing DO reference for a brand where physical PIN cards were still a primary payment method, so the redesign couldn't just inherit patterns built for other, more digitally-native brands. It had to work for a customer base that skewed older and less digital, on a fixed June deadline with two-week sprint cycles for review and approval.",

    // 6. The Problem
    problemBreakdown: [
      {
        icon: "target",
        title: "PIN Redemption Was Nearly Invisible",
        description:
          "Buried inside device details, a small CTA for an action half of customers relied on, that then dropped them into a separate account-or-PIN screen with manual entry and a captcha. A 2025 Quantum Metrics study put conversion on that legacy screen at roughly 47.6%, a 52% drop-off.",
      },
      {
        icon: "shield",
        title: "No Single Entry Point for Refill",
        description:
          "Refill, plan changes, and PIN redemption each lived behind separate, buried sub-page CTAs.",
      },
      {
        icon: "lightning",
        title: "Plan Comparison Was a Dead End",
        description:
          "No way to filter 7-day or multi-month plans in flow, just a forced separate screen, and 7-day plans were kept hidden despite strong performance.",
      },
      {
        icon: "alert",
        title: "Customers Couldn't Tell What Plan They Had",
        description:
          "No persistent anchor once they started comparing options.",
      },
    ],

    // 7. Approach
    approach: [
      {
        title: "Map before you redesign",
        paragraphs: [
          "I mapped the entire legacy refill journey end to end before touching a single screen. Refill wasn't one flow, it was several disconnected paths depending on entry point (nav, dashboard, device details), and the fastest way to find real savings was to lay all of them side by side rather than redesign each screen in isolation.",
          "That map is what turned a scattered, multi-page journey into 2 to 3 steps, and the same method carried over when the team scoped multi-line refill afterward.",
        ],
      },
      {
        title:
          "Design for the customer who's actually there, not the one DO assumed",
        paragraphs: [
          "I placed PIN redemption directly on the dashboard, not folded into a secondary flow. DO's broader direction leaned digital-first, and other brands in the migration didn't carry the same PIN dependency. But internal data showed roughly half of Straight Talk's customers still redeem with physical cards, so building around an idealized, more digital customer would have buried a primary action for half the base.",
          "Nobody asked for that placement specifically; I proposed it based on the usage data rather than the flow assumptions carried over from the blueprint.",
        ],
      },
      {
        title: "Make a forced requirement do double duty",
        paragraphs: [
          "The business needed a new login requirement for attribution tracking it never had in the legacy flow, which meant adding a step to a journey I was simultaneously trying to shorten. Instead of just bolting login onto the existing flow, I paired it with three clearly mapped dashboard entry points, one each for refill, change plan, and PIN redemption, so the extra step also clarified where customers should go instead of just slowing them down.",
        ],
      },
      {
        title: "Reuse the system, adjust for the job",
        paragraphs: [
          "The refill PLP was built on top of the agency's existing Shop PLP rather than from scratch. Shopping for a new plan and refilling an existing one are different jobs, but the underlying components were sound.",
          "The real work was adjusting them: adding a dropdown to filter 7-day and multi-month plans that the legacy flow forced into a separate screen, and increasing 7-day plan visibility per a business call to promote it more broadly given how well it was performing.",
        ],
      },
    ],

    // 8. The Solution
    solution:
      "The full flow was rebuilt from the ground-up journey map: single-line refill in 2 to 3 steps, dashboard straight through to Mini Cart, with a sticky, dynamically updating current-plan summary so customers never lose track of what they have while they compare.",
    solutionCards: [
      {
        icon: "target",
        title: "Dashboard as the Single Entry Point",
        description:
          "Three entry points mapped to refill, change plan, and PIN redemption, replacing scattered sub-page CTAs.",
      },
      {
        icon: "shield",
        title: "PIN Redemption Surfaced on the Dashboard",
        description:
          'Placed under "Pay Now" and "Review Plans & Perks" instead of buried in device details, directly serving the roughly 50% of customers still redeeming with physical PIN cards.',
      },
      {
        icon: "lightning",
        title: "Refill PLP With In-Flow Plan Filtering",
        description:
          "A dropdown for 7-day and multi-month plans in place of a forced separate screen, with increased 7-day visibility per business direction.",
      },
    ],
  },
  {
    // 1. Hero Section
    slug: "kfc-pdp-redesign",
    title: "KFC",
    blurb:
      "Simplifying the product detail page to reduce friction in the ordering flow, making customization faster and clearer without disrupting familiar patterns.",
    tags: ["E-Commerce", "Food & Beverage", "B2C"],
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
        label: "of participants reported higher satisfaction",
        value: "90%",
      },
    ],
    imageSections: [
      {
        sectionLabel: "THE PROBLEM",
        heading: "Before: The Original PDP",
        layout: "side-by-side",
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
        sectionLabel: "THE SOLUTION",
        heading: "The Redesigned PDP",
        layout: "single",
        placement: "after-solution",
        images: [
          {
            src: kfcAfterSolution,
            alt: "KFC Mobile Mockup showing the redesigned product detail page",
            caption:
              "The new PDP features clear customization steps, visible key options, and real-time feedback",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Product Designer",
    client: "KFC (via Photon)",
    timeline: "6 months",
    platform: "Desktop, Mobile Web, App",

    // 3. TL;DR
    tldr: [
      "Improved task success to 88% across platforms",
      "Reduced average task completion time by 20%",
      "Simplified a high-friction customization flow used at scale",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I owned the UX design for the product detail page redesign end-to-end, from framing the problem through defining the solution and validating it through usability testing. I worked closely with product managers, engineers, and stakeholders to align on priorities, navigate technical constraints, and make tradeoffs that balanced customer needs with business goals across desktop, mobile web, and app.",
    coreContributions: [
      "Bringing key decisions into view earlier in the flow",
      "Reducing repeated actions and redundant sections",
      "Grouping related options to make choices easier to scan",
      "Providing clearer feedback as users made selections",
    ],

    // 5. The Challenge
    challenge:
      "New meal options and customization made the product detail page harder to use when customers needed clarity. Feedback highlighted three issues that slowed decision-making.",

    // 6. The Problem
    problemBreakdown: [
      {
        icon: "target",
        title: "Overwhelming Layout on Mobile",
        description:
          "The layout improved by reducing image dominance and highlighting details.",
      },
      {
        icon: "shield",
        title: "Fragmented Customization Flow",
        description:
          "Sauce customization options were limited to one, making the flow confusing.",
      },
      {
        icon: "lightning",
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
          "Streamlining user flows to minimize cognitive load and hesitation at critical interaction points.",
      },
      {
        icon: "arrow-up-circle",
        title: "Surface key choices earlier",
        description:
          "Prioritizing primary actions and essential data to reduce time-to-value for operators.",
      },
      {
        icon: "layout-grid",
        title: "Preserve familiar patterns",
        description:
          "Leveraging established mental models to flatten the learning curve for experienced users.",
      },
      {
        icon: "mobile",
        title: "Optimize for mobile first",
        description:
          "Ensuring critical command functions are accessible and responsive on portable field devices.",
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
    slug: "senegence-redesign",
    title: "SENEGENCE",
    blurb:
      "Redesigning the e-commerce experience to improve product discovery, clarify product information, and streamline the purchase flow.",
    tags: ["Retail", "E-Commerce", "Beauty & Cosmetics"],
    metrics: [
      { label: "conversions within 6 months", value: "82K" },
      { label: "in revenue impact post launch", value: "$7.2M" },
      { label: "from top-performing product", value: "$540K" },
    ],
    imageSections: [
      {
        sectionLabel: "THE SOLUTION",
        heading: "The Redesigned Checkout Experience",
        layout: "single",
        placement: "after-solution",
        images: [
          {
            src: sgAfterSolution,
            alt: "SeneGence redesigned checkout experience showing a streamlined cart summary, clear pricing, and confident purchase confirmation",
            caption:
              "The redesigned checkout flow clarifies pricing, reduces friction at review, and builds trust with consistent patterns across devices.",
          },
        ],
      },
    ],

    // 2. Project Metadata
    role: "Lead Product Designer",
    client: "SeneGence International",
    timeline: "6 Months",
    platform: "E-Commerce Web & Mobile",

    // 3. TL;DR
    tldr: [
      "Increased conversions after launch",
      "Generated meaningful post-launch revenue",
      "Improved consistency across devices",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I led the product design for SeneGence's e-commerce redesign, focusing on improving product discovery, streamlining the purchase flow, and creating a consistent design system. I collaborated with stakeholders, developers, and the marketing team to deliver a responsive experience that drove measurable business results.",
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
        icon: "target",
        title: "Difficult Product Discovery",
        description:
          "Customers struggled to find products due to poor navigation structure and overwhelming category pages.",
      },
      {
        icon: "shield",
        title: "Unclear Product Information",
        description:
          "Product pages lacked clear differentiation, making it hard for customers to understand what they were buying.",
      },
      {
        icon: "lightning",
        title: "Inconsistent Experience",
        description:
          "The site lacked visual consistency across pages, creating friction and reducing trust during the purchase flow.",
      },
    ],

    // 7. Design Principles
    // (none for this case study)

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
    slug: "cellebrite-website",
    title: "CELLEBRITE",
    blurb:
      "Improving Cellebrite's website to make complex offerings easier to understand and navigate.",
    tags: ["Public Safety & Forensics", "B2B"],
    metrics: [
      { label: "increase in page views", value: "26%" },
      { label: "reduction in bounce rate", value: "21%" },
      {
        label: "improvement in engagement",
        value: "Significant",
      },
    ],

    // 2. Project Metadata
    role: "Senior Product Designer",
    client: "Cellebrite",
    timeline: "3 Months",
    platform: "Corporate Website",

    // 3. TL;DR
    tldr: [
      "Increased page views by 26%",
      "Reduced bounce rate by 21%",
      "Improved content clarity and navigation",
    ],

    // 4. My Role + Core Contributions
    roleDescription:
      "I led the redesign of Cellebrite's corporate website, focusing on simplifying complex product information and improving the overall user experience. I worked with product marketing, content strategists, and developers to create a clearer, more navigable site structure.",
    coreContributions: [
      "Reorganized content hierarchy for clarity",
      "Simplified layouts and reduced visual noise",
      "Created clearer paths to key information",
      "Improved messaging clarity across pages",
    ],

    // 5. The Challenge
    challenge:
      "The website had grown cluttered over time, making it hard for visitors to quickly understand the product offerings.",

    // 6. The Problem
    problemBreakdown: [
      {
        icon: "target",
        title: "Cluttered Information Architecture",
        description:
          "Years of content additions had created a confusing site structure that made it difficult for visitors to find what they needed.",
      },
      {
        icon: "shield",
        title: "Complex Product Messaging",
        description:
          "Technical product descriptions were difficult to understand, causing visitors to leave before grasping the value proposition.",
      },
      {
        icon: "lightning",
        title: "Poor Visual Hierarchy",
        description:
          "Pages lacked clear focal points and call-to-actions, leading to high bounce rates and low engagement.",
      },
    ],

    // 7. Design Principles
    // (none for this case study)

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
  body: "Feel free to reach out for any collab work, remote opportunities or to just talk about design.",
  action: { label: "Get in touch", href: CONTACT_EMAIL },
};
