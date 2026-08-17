export const COMPANY = {
  name: "Wealth-bond Finance",
  legal: "Wealth-bond Global Technologies S.A.",
  reg: "CHE-192.483.710",
  hq: "15 Rue du Rhône, 1204 Geneva, Switzerland",
  whatsapp: "+48 725 954 149",
  whatsappHref: "https://wa.me/48725954149",
  email: "support@wealthbondfinance.com ",
  cert: "ISO/IEC 27001 Audited Infrastructure",
};

export const NAV = [
  { label: "Home", path: "/" },
  { label: "Strategies", path: "/strategy" },
  { label: "Infrastructure", path: "/infrastructure" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const STRATEGIES = [
  {
    slug: "sovereign-core",
    name: "Sovereign Core",
    tier: "Foundational Allocation",
    rewards: "5.4%",
    stability: "99.98%",
    lock: "30 days",
    minimum: "1,000 units",
    summary:
      "A conservative allocation deployed across long-standing validation networks with the deepest operational history.",
    detail:
      "Sovereign Core distributes allocations across a diversified set of tier-one validation nodes operated inside our Geneva and Zürich facilities. Reward distribution is settled daily and never depends on a single node's uptime.",
  },
  {
    slug: "geneva-balanced",
    name: "Geneva Balanced",
    tier: "Structured Allocation",
    rewards: "8.1%",
    stability: "99.94%",
    lock: "90 days",
    minimum: "5,000 units",
    summary:
      "A structured allocation balancing continuous reward generation against measured network exposure.",
    detail:
      "Geneva Balanced applies dynamic allocation strategies, rebalancing node weightings weekly according to validation performance and network participation depth.",
  },
  {
    slug: "alpine-dynamic",
    name: "Alpine Dynamic",
    tier: "Performance Allocation",
    rewards: "12.6%",
    stability: "99.81%",
    lock: "180 days",
    minimum: "25,000 units",
    summary:
      "A performance allocation for participants seeking maximum digital asset utility across emerging validation networks.",
    detail:
      "Alpine Dynamic participates in newer decentralised validation networks where reward rates are higher and participation windows are limited. Allocations remain custodied within audited infrastructure at all times.",
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Select Allocation",
    body: "Choose from curated digital asset strategies, each with published reward ranges and validation stability records.",
  },
  {
    n: "02",
    title: "Deploy to Node",
    body: "Secure assets within our audited Swiss infrastructure, distributed across independent validation nodes.",
  },
  {
    n: "03",
    title: "Generate Rewards",
    body: "Monitor real-time yield distribution through your dashboard, with daily settlement and full withdrawal visibility.",
  },
];