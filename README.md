# Crypto Opportunities Dashboard

A comprehensive web application for discovering, tracking, and managing verified cryptocurrency earning opportunities including airdrops, testnets, and bounties.

## 🌐 Live Demo

**Website:** https://cryptodash-odnwwv6v.manus.space

## ✨ Features

- **19 Verified Opportunities** - Curated list of airdrops, testnets, and bounties
- **Advanced Filtering** - Filter by opportunity type (Airdrop/Testnet/Bounty) and risk level (Low/Medium/High)
- **Real-time Search** - Search opportunities by name and description
- **Risk Indicators** - Color-coded badges for quick risk assessment
- **Detailed Information** - Comprehensive opportunity cards with:
  - Participation instructions
  - Reward amounts and types
  - Source verification links
  - Last updated timestamps
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Statistics Dashboard** - Real-time counts of opportunities by category
- **Modal Details View** - Click "Details" to see full opportunity information

## 🛠️ Tech Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- Shadcn/UI components
- tRPC for type-safe API calls
- Lucide React for icons

**Backend:**
- Express.js server
- tRPC 11 for RPC procedures
- MySQL/TiDB database
- Drizzle ORM for type-safe queries

**Features:**
- Manus OAuth authentication
- Server-side filtering and search
- RESTful API architecture
- Responsive error handling

## 📦 Project Structure

```
crypto-opportunities/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # Utilities and tRPC client
│   │   └── index.css      # Global styles
│   └── public/            # Static assets
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedure definitions
│   ├── db.ts              # Database query helpers
│   └── _core/             # Core server utilities
├── drizzle/               # Database schema and migrations
├── scripts/               # Utility scripts
└── package.json           # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm package manager
- MySQL/TiDB database

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/crypto-opportunities-dashboard.git
cd crypto-opportunities-dashboard
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables (create .env.local):
```
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=your_oauth_url
```

4. Run database migrations:
```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

5. Seed the database with opportunities:
```bash
node scripts/seed-opportunities.mjs
```

6. Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📊 Database Schema

### Opportunities Table
- `id` - Primary key (auto-increment)
- `name` - Opportunity name
- `type` - Type: 'airdrop' | 'testnet' | 'bounty'
- `description` - Detailed description
- `status` - Status: 'active' | 'potential' | 'past'
- `riskLevel` - Risk level: 'low' | 'medium' | 'high'
- `rewardAmount` - Reward amount (e.g., "$1,000,000")
- `rewardType` - Type of reward (e.g., "USDC", "Tokens")
- `sourceUrl` - Link to opportunity source
- `sourceTitle` - Source name
- `participationInstructions` - How to participate
- `notes` - Additional information
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## 🧪 Testing

Run the test suite:
```bash
pnpm test
```

Tests include:
- API endpoint validation
- Filtering and search functionality
- Data integrity checks
- Risk level and status validation

## 📝 API Endpoints

### tRPC Procedures

**List opportunities:**
```typescript
trpc.opportunities.list.useQuery({
  type?: 'airdrop' | 'testnet' | 'bounty',
  riskLevel?: 'low' | 'medium' | 'high',
  search?: string
})
```

**Get opportunity by ID:**
```typescript
trpc.opportunities.getById.useQuery({ id: number })
```

## 🎨 Styling

The application uses:
- **Tailwind CSS 4** for utility-first styling
- **CSS Variables** for theming (light/dark mode)
- **Color-coded badges** for risk levels and status
- **Responsive grid layouts** for mobile-first design

### Color Scheme
- **Low Risk:** Green (#10b981)
- **Medium Risk:** Yellow (#f59e0b)
- **High Risk:** Red (#ef4444)
- **Active:** Blue (#3b82f6)
- **Potential:** Purple (#a855f7)
- **Past:** Gray (#6b7280)

## 🔒 Security Notes

- All API calls are server-side validated
- Database queries use parameterized statements to prevent SQL injection
- Environment variables are never exposed to the client
- OAuth authentication for sensitive operations
- HTTPS enforced in production

## 📈 Future Enhancements

- [ ] User favorites/bookmarks system
- [ ] Email notifications for new opportunities
- [ ] Community opportunity submissions with verification
- [ ] Advanced analytics and opportunity performance tracking
- [ ] Mobile app version
- [ ] Integration with blockchain explorers
- [ ] Automated opportunity discovery

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with Manus AI - Building crypto opportunities discovery platform.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or visit the live website.

---

**Happy hunting for crypto opportunities!** 🚀
