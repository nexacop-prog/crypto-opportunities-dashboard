import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

// Define the opportunities table structure directly
const opportunities = {
  name: "opportunities",
};

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL environment variable is not set");
  process.exit(1);
}

const opportunitiesData = [
  // Airdrops
  {
    name: "Concrete",
    type: "airdrop",
    description: "Cross-chain yield and lending platform operating across multiple blockchains",
    status: "active",
    riskLevel: "medium",
    rewardAmount: "TBD",
    rewardType: "CONCRETE tokens",
    sourceUrl: "https://airdrops.io/concrete/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Visit the Concrete airdrop page\n2. Complete social tasks (follow, retweet, join Discord)\n3. Deposit assets to earn points\n4. Refer friends for additional rewards\n5. Wait for token distribution",
    notes: "Appears legitimate but deposit actions carry risk. Verify contract addresses before depositing.",
  },
  {
    name: "Noise",
    type: "airdrop",
    description: "Base ecosystem trend forecasting platform backed by Paradigm and GSR",
    status: "active",
    riskLevel: "low",
    rewardAmount: "TBD",
    rewardType: "NOISE tokens",
    sourceUrl: "https://noise.xyz/",
    sourceTitle: "Noise Official",
    participationInstructions: "1. Visit noise.xyz\n2. Submit your email to join the waitlist\n3. Secure early access to the platform\n4. More updates coming soon",
    notes: "Backed by reputable VCs including Paradigm and GSR. Waitlist participation is low risk.",
  },
  {
    name: "OpenStocks",
    type: "airdrop",
    description: "Platform for trading stocks and earning crypto rewards",
    status: "active",
    riskLevel: "high",
    rewardAmount: "Varies",
    rewardType: "Crypto rewards",
    sourceUrl: "https://airdrops.io/openstocks/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Register on OpenStocks platform\n2. Deposit USDT to participate\n3. Trade to earn points\n4. Accumulate rewards over time",
    notes: "Requires depositing funds. Proceed with extreme caution and only use funds you can afford to lose.",
  },
  {
    name: "Bybit",
    type: "airdrop",
    description: "Centralized cryptocurrency exchange with airdrop campaigns",
    status: "active",
    riskLevel: "medium",
    rewardAmount: "Varies",
    rewardType: "Crypto rewards",
    sourceUrl: "https://airdrops.io/bybit/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Register on Bybit exchange\n2. Complete KYC verification\n3. Join the airdrop campaign\n4. Deposit and trade to earn rewards",
    notes: "Centralized exchange. Requires KYC and deposits.",
  },
  {
    name: "Binance",
    type: "airdrop",
    description: "World's largest crypto exchange with airdrop opportunities",
    status: "active",
    riskLevel: "medium",
    rewardAmount: "$10 USDC",
    rewardType: "USDC",
    sourceUrl: "https://airdrops.io/binance/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Register on Binance\n2. Complete KYC verification\n3. Make 1 trade\n4. Receive $10 USDC reward",
    notes: "Requires KYC and trading. Binance is a reputable, established exchange.",
  },
  {
    name: "Calamity",
    type: "airdrop",
    description: "Game playtest with $50K prize pool",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Up to $50K",
    rewardType: "Prize pool",
    sourceUrl: "https://airdrops.io/calamity/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Visit Calamity game page\n2. Participate in game playtest\n3. Compete for prizes from $50K pool\n4. Winners announced after testing period",
    notes: "Game playtest, generally low financial risk.",
  },
  {
    name: "BEAN",
    type: "airdrop",
    description: "Play-to-earn game earning ETH and BEAN tokens",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Variable",
    rewardType: "ETH + BEAN",
    sourceUrl: "https://airdrops.io/bean/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Download and install BEAN game\n2. Play the game\n3. Earn ETH and BEAN tokens based on performance\n4. Withdraw earned tokens",
    notes: "Play-to-earn model, generally low financial risk.",
  },
  {
    name: "Upshot",
    type: "airdrop",
    description: "NFT valuation platform with referral rewards",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Points-based",
    rewardType: "UPSHOT tokens",
    sourceUrl: "https://airdrops.io/upshot/",
    sourceTitle: "Airdrops.io",
    participationInstructions: "1. Visit Upshot platform\n2. Refer friends to the platform\n3. Earn points for each successful referral\n4. Accumulate points toward token rewards",
    notes: "Referral program, generally low risk.",
  },

  // Testnets
  {
    name: "Monad",
    type: "testnet",
    description: "High-performance Layer 1 blockchain with Ethereum compatibility",
    status: "active",
    riskLevel: "low",
    rewardAmount: "MON tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://claim.monad.xyz/",
    sourceTitle: "Monad Official",
    participationInstructions: "1. Visit Monad testnet\n2. Deploy smart contracts\n3. Participate in testing and validation\n4. Run a validator node (optional)\n5. Contribute as a developer\n6. Check eligibility on claim portal",
    notes: "Well-regarded project. Testnet participation is generally low risk.",
  },
  {
    name: "ZetaChain",
    type: "testnet",
    description: "Omnichain Layer 1 enabling native Bitcoin interoperability",
    status: "active",
    riskLevel: "low",
    rewardAmount: "ZETA tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://www.zetachain.com/",
    sourceTitle: "ZetaChain Official",
    participationInstructions: "1. Access ZetaChain testnet\n2. Complete beginner-friendly tasks\n3. Bridge assets between chains\n4. Deploy contracts\n5. Participate in cross-chain interactions",
    notes: "Easy testnet tasks, good for beginners.",
  },
  {
    name: "Scroll zkEVM",
    type: "testnet",
    description: "Ethereum-equivalent zkEVM Layer 2 scaling solution",
    status: "active",
    riskLevel: "low",
    rewardAmount: "SCROLL tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://scroll.io/",
    sourceTitle: "Scroll Official",
    participationInstructions: "1. Access Scroll testnet\n2. Deploy smart contracts\n3. Execute swaps on DEXs\n4. Bridge assets to/from Ethereum\n5. Participate in ecosystem activities",
    notes: "Ethereum-equivalent zkEVM Layer 2.",
  },
  {
    name: "Taiko",
    type: "testnet",
    description: "Type 1 zk-Rollup with full EVM equivalence",
    status: "active",
    riskLevel: "low",
    rewardAmount: "TAIKO tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://taiko.xyz/",
    sourceTitle: "Taiko Official",
    participationInstructions: "1. Access Taiko testnet\n2. Complete frequent testnet quests\n3. Achieve milestone-based rewards\n4. Deploy and test contracts\n5. Provide feedback on protocol",
    notes: "Frequent testnet quests and milestone-based rewards.",
  },
  {
    name: "Celestia",
    type: "testnet",
    description: "Modular data availability network for scaling",
    status: "active",
    riskLevel: "low",
    rewardAmount: "TIA tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://celestia.org/",
    sourceTitle: "Celestia Official",
    participationInstructions: "1. Set up a Celestia node\n2. Operate as a validator\n3. Participate in data availability sampling\n4. Contribute to network security",
    notes: "Testnet rewards focus on node operation and validator participation.",
  },
  {
    name: "Fuel Network",
    type: "testnet",
    description: "High-performance execution layer using the Sway language",
    status: "active",
    riskLevel: "low",
    rewardAmount: "FUEL tokens",
    rewardType: "Testnet rewards",
    sourceUrl: "https://fuel.network/",
    sourceTitle: "Fuel Official",
    participationInstructions: "1. Learn the Sway programming language\n2. Deploy contracts on Fuel testnet\n3. Run a Fuel node\n4. Contribute as a developer\n5. Participate in network validation",
    notes: "Rewards technical contributors and node runners.",
  },
  {
    name: "LayerZero",
    type: "testnet",
    description: "Cross-chain messaging protocol enabling omnichain applications",
    status: "potential",
    riskLevel: "low",
    rewardAmount: "ZRO tokens",
    rewardType: "Potential retroactive airdrop",
    sourceUrl: "https://layerzero.network/",
    sourceTitle: "LayerZero Official",
    participationInstructions: "1. Use LayerZero-powered dApps\n2. Execute cross-chain transactions\n3. Bridge assets across chains\n4. Accumulate activity history\n5. Await potential retroactive airdrop announcement",
    notes: "Potential retroactive airdrops for active users.",
  },

  // Bounties
  {
    name: "Origin Protocol",
    type: "bounty",
    description: "Decentralized commerce protocol with bug bounty program",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Up to $1,000,000",
    rewardType: "USDC/ETH",
    sourceUrl: "https://immunefi.com/bug-bounty/originprotocol/",
    sourceTitle: "Immunefi",
    participationInstructions: "1. Review Origin Protocol smart contracts\n2. Audit code for vulnerabilities\n3. Prepare proof of concept (PoC)\n4. Submit findings to Immunefi\n5. Await review and reward determination",
    notes: "Requires technical expertise in smart contract security.",
  },
  {
    name: "Polygon",
    type: "bounty",
    description: "Leading Ethereum scaling solution with active bug bounty",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Up to $250,000",
    rewardType: "USDC/MATIC",
    sourceUrl: "https://immunefi.com/bug-bounty/polygon/",
    sourceTitle: "Immunefi",
    participationInstructions: "1. Review Polygon smart contracts\n2. Test network security\n3. Identify vulnerabilities\n4. Submit findings with PoC\n5. Receive reward upon verification",
    notes: "Requires technical expertise in smart contract security.",
  },
  {
    name: "Injective",
    type: "bounty",
    description: "Decentralized derivatives exchange with high-value bounties",
    status: "active",
    riskLevel: "low",
    rewardAmount: "Up to $500,000",
    rewardType: "USDC/INJ",
    sourceUrl: "https://immunefi.com/bug-bounty/injective/",
    sourceTitle: "Immunefi",
    participationInstructions: "1. Analyze Injective protocol\n2. Test smart contracts\n3. Identify security issues\n4. Prepare detailed PoC\n5. Submit to Immunefi bounty program",
    notes: "Requires technical expertise in smart contract security.",
  },
  {
    name: "Gitcoin Grants",
    type: "bounty",
    description: "Funding rounds for public goods and open-source projects",
    status: "active",
    riskLevel: "low",
    rewardAmount: "$1.8M+ per round",
    rewardType: "Crypto grants",
    sourceUrl: "https://grants.gitcoin.co/",
    sourceTitle: "Gitcoin Official",
    participationInstructions: "1. Visit Gitcoin Grants\n2. Browse available grants\n3. Apply for relevant grants\n4. Build your project\n5. Receive funding from community",
    notes: "Check specific grants for requirements and deadlines.",
  },
];

async function seedDatabase() {
  try {
      const connection = await mysql.createConnection(DATABASE_URL);

    console.log("Starting database seeding...");

    for (const opp of opportunitiesData) {
      await connection.execute(
        `INSERT INTO opportunities (name, type, description, status, riskLevel, rewardAmount, rewardType, sourceUrl, sourceTitle, participationInstructions, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          opp.name,
          opp.type,
          opp.description,
          opp.status,
          opp.riskLevel,
          opp.rewardAmount,
          opp.rewardType,
          opp.sourceUrl,
          opp.sourceTitle,
          opp.participationInstructions,
          opp.notes,
        ]
      );
      console.log(`✓ Added: ${opp.name}`);
    }

    console.log("\n✅ Database seeding completed successfully!");
    console.log(`Total opportunities added: ${opportunitiesData.length}`);

    await connection.end();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
