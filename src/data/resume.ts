import { featuredProjects, otherProjects, type Project } from "@/data/projects";

/**
 * The résumé at /resume (and the PDF cut from it, public/resume.pdf).
 *
 * Identity, links and skills come from site.ts and skills.ts, so the résumé
 * never drifts from the portfolio. What lives here is résumé-only copy:
 * the summary, experience and tighter project bullets. Dates come from
 * each repository's first commit.
 *
 * After editing, regenerate the PDF with `npm run resume:pdf`.
 */

export const summary =
  "Full-stack developer who ships whole products: the interface, the API, the database and the smart contract. I build across web, Web3 and AI with TypeScript, React, Next.js, Node.js and PostgreSQL, on Sui, Solana, NEAR and BNB Chain, and on the Claude and Gemini APIs. Every project ships deployed, tested, and with honest notes on what is live and what isn't.";

export interface Role {
  title: string;
  org: string;
  when: string;
  points: string[];
}

export const experience: Role[] = [
  {
    title: "Full-stack Developer",
    org: "Independent · Remote",
    when: "2025 – Present",
    points: [
      "Design, build and deploy products end to end: React and Next.js interfaces, Node.js, Express and Hono APIs, PostgreSQL and Supabase data, and smart contracts in Rust and Solidity.",
      "Built SafeSettle for CoinGecko's Long Tail hackathon on Solana, Guardian KYA for the BNB Chain Agent ID hackathon, Sui Money for Total Recall, and CrewPass and Atesta for the NEAR Hackathon NFT track, each designed, built and deployed inside the hackathon window.",
      "Put AI to work inside products on the Claude and Gemini APIs, keeping keys server-side and guarding model output in code (HackForge AI, ReplyGuy, VitaRecall).",
      "Ship with Vitest and Playwright tests, GitHub Actions CI, threat models for on-chain code, and README notes that say plainly what runs on testnet and what on mainnet.",
    ],
  },
  {
    title: "Youth Corps Member (NYSC)",
    org: "Oyo State Water Corporation, Ibadan",
    when: "Feb 2024 – Feb 2025",
    points: [
      "Supported operation and maintenance of the municipal water supply across the Ibadan metropolis in the Water Engineering Department.",
      "Ran field inspections and water-quality data collection, and wrote the technical reports from them.",
    ],
  },
  {
    title: "Web3 Community Builder",
    org: "Web3 communities",
    when: "Before 2025",
    points: [
      "Built trivia games, badge and card generators and small interactive tools for Web3 communities, used by thousands of members.",
      "Learned to ship fast and design for people who won't read instructions: mobile first, one obvious action, no sign-up wall.",
    ],
  },
];

export interface Credential {
  title: string;
  from: string;
  when?: string;
}

/** Degree first, then certification and membership. Taken from the engineering CV. */
export const education: Credential[] = [
  {
    title: "B.Eng. Water Resources & Environmental Engineering",
    from: "University of Ilorin",
    when: "2023",
  },
  {
    title: "HSE Level 1, 2 & 3",
    from: "World Safety Organization (IACSEET accredited)",
    when: "2023",
  },
  {
    title: "Graduate Member (GMNSE)",
    from: "Nigerian Society of Engineers",
  },
];

export interface ResumeProject {
  project: Project;
  when: string;
  points: string[];
}

const byTitle = (title: string): Project => {
  const found = [...featuredProjects, ...otherProjects].find((p) => p.title === title);
  if (!found) throw new Error(`resume.ts: no project titled "${title}" in projects.ts`);
  return found;
};

/** The builds a reviewer should read first, with what each one proves. */
export const selectedProjects: ResumeProject[] = [
  {
    project: byTitle("HackForge AI"),
    when: "Dec 2026",
    points: [
      "Turns a hackathon's rules into three ideas scored against the event's own judging criteria, each grounded in a vault of 203 verified past winners, with a 19-point technical blueprint per idea.",
      "Upgrade mode audits an existing project against a new hackathon. Lineage is checked in code so ideas never cite unverified winners; Gemini sits behind a provider interface with model fallback on outages and quota limits.",
    ],
  },
  {
    project: byTitle("SafeSettle"),
    when: "Dec 2026",
    points: [
      "Solana wallet audit that rates every holding Safe, High slippage or Risky by liquidity and price impact, with a plain-language diagnosis of where losses came from.",
      "USDC invoices payable with any liquid token: a Jupiter exact-out swap in one versioned transaction pays the merchant the exact amount, verified on chain. Live on mainnet.",
    ],
  },
  {
    project: byTitle("Guardian KYA"),
    when: "Nov – Dec 2026",
    points: [
      "Safety check an AI agent calls before touching a contract, a skill file or calldata on BNB Chain; deterministic guardrails set a floor the AI judge can raise but never lower.",
      "Verdicts are signed (EIP-712) and recorded on a verified mainnet contract as a soulbound passport; ships as an installable agent skill.",
    ],
  },
  {
    project: byTitle("Sui Money"),
    when: "Oct – Nov 2026",
    points: [
      "Wallet budget that learns from labelled payments stored on Walrus Memory and turns them into a safe daily spend, savings-goal tracking and a warning before a payment cuts into a bill.",
      "Reads native USDC on Sui Mainnet through Tatum, live at sui-money.vercel.app.",
    ],
  },
  {
    project: byTitle("CrewPass"),
    when: "Nov 2026",
    points: [
      "Membership NFTs that each own a NEAR account, earn from their programme and level up from Bronze to Platinum on chain.",
      "On sale the buyer takes over the account and the seller keeps no way back in.",
    ],
  },
];

/** One line each: the rest of the shipped work. */
export const moreProjects: { project: Project; when: string; line: string }[] = [
  {
    project: byTitle("Exam Studio"),
    when: "Oct – Nov 2026",
    line: "Exam papers and marking guides from a school's topics, as Word or PDF, for a primary school in Ilorin. React, Gemini.",
  },
  {
    project: byTitle("Priscilla Adorned"),
    when: "Nov 2026",
    line: "Portfolio site for a Warri fashion designer: pieces by style, orders on WhatsApp. Next.js, Sanity.",
  },
  {
    project: byTitle("Atesta"),
    when: "Nov 2026",
    line: "Contribution records confirmed by the organisations that saw the work, as revocable credential NFTs on NEAR.",
  },
  {
    project: byTitle("CircuitWill"),
    when: "Nov 2026",
    line: "Money will on X Layer: an agent proposes payments, your rule circuits decide what moves. Solidity, Foundry.",
  },
  {
    project: byTitle("VitaRecall"),
    when: "Sep – Oct 2026",
    line: "Gemini care companion with recall from Walrus Memory on mainnet; a hackathon pilot on fictional patient data.",
  },
  {
    project: byTitle("ReplyGuy"),
    when: "Aug 2026",
    line: "Five toned replies to any X post, with a code guard against clichés and repeats. Claude and Gemini APIs.",
  },
  {
    project: byTitle("MAME Mosaic Wall"),
    when: "Aug 2026",
    line: "Live community photo mosaic matching avatars to tiles by colour. Next.js, Redis, Sharp.",
  },
  {
    project: byTitle("MoonPay Love Card"),
    when: "Aug 2026",
    line: "Fan-card generator and community wall; Claude via a serverless function. React, Supabase.",
  },
  {
    project: byTitle("Exam Mistake Memory v2"),
    when: "Aug 2026",
    line: "Study-agent prompt that separates lucky guesses from confident mistakes, on Walrus Mainnet.",
  },
  {
    project: byTitle("Provernaire Trivia"),
    when: "Jul 2025",
    line: "Trivia with token rewards and staking, shipped as frontend, backend and staking app.",
  },
];

/** "https://www.github.com/a/b" → "github.com/a/b" for print. */
export const bareUrl = (href: string) =>
  href.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
