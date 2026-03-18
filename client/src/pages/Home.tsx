import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { FilterPanel } from "@/components/FilterPanel";
import { OpportunitiesTable } from "@/components/OpportunitiesTable";
import { OpportunityDetailModal } from "@/components/OpportunityDetailModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, TrendingUp, Zap } from "lucide-react";
import type { Opportunity } from "../../../drizzle/schema";

export default function Home() {
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string | undefined>(undefined);
  const [selectedRiskLevel, setSelectedRiskLevel] = useState<string | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<string>("all");

  // Fetch all opportunities
  const { data: opportunities = [], isLoading } = trpc.opportunities.list.useQuery({
    type: selectedType as "airdrop" | "testnet" | "bounty" | undefined,
    riskLevel: selectedRiskLevel as "low" | "medium" | "high" | undefined,
    search: search || undefined,
  });

  // Filter by tab
  const filteredOpportunities = useMemo(() => {
    if (activeTab === "all") return opportunities;
    return opportunities.filter((opp) => opp.type === activeTab);
  }, [opportunities, activeTab]);

  // Calculate statistics
  const stats = useMemo(() => {
    return {
      total: opportunities.length,
      airdrops: opportunities.filter((o) => o.type === "airdrop").length,
      testnets: opportunities.filter((o) => o.type === "testnet").length,
      bounties: opportunities.filter((o) => o.type === "bounty").length,
      active: opportunities.filter((o) => o.status === "active").length,
    };
  }, [opportunities]);

  const handleReset = () => {
    setSearch("");
    setSelectedType(undefined);
    setSelectedRiskLevel(undefined);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-accent/10">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h1 className="text-3xl font-bold">Crypto Opportunities</h1>
          </div>
          <p className="text-muted-foreground">
            Discover and track verified airdrops, testnets, and bounties
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Zap className="w-8 h-8 text-muted-foreground/50" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Airdrops</p>
                <p className="text-2xl font-bold">{stats.airdrops}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Testnets</p>
                <p className="text-2xl font-bold">{stats.testnets}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Bounties</p>
                <p className="text-2xl font-bold">{stats.bounties}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Active Now</p>
                <p className="text-2xl font-bold">{stats.active}</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterPanel
            search={search}
            onSearchChange={setSearch}
            type={selectedType}
            onTypeChange={setSelectedType}
            riskLevel={selectedRiskLevel}
            onRiskLevelChange={setSelectedRiskLevel}
            onReset={handleReset}
          />
        </div>

        {/* Tabs and Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b border-border bg-muted/50 p-0">
              <TabsTrigger
                value="all"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
              >
                All ({stats.total})
              </TabsTrigger>
              <TabsTrigger
                value="airdrop"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
              >
                Airdrops ({stats.airdrops})
              </TabsTrigger>
              <TabsTrigger
                value="testnet"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
              >
                Testnets ({stats.testnets})
              </TabsTrigger>
              <TabsTrigger
                value="bounty"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
              >
                Bounties ({stats.bounties})
              </TabsTrigger>
            </TabsList>

            <div className="p-4">
              <TabsContent value="all" className="mt-0">
                <OpportunitiesTable
                  opportunities={filteredOpportunities}
                  isLoading={isLoading}
                  onSelectOpportunity={setSelectedOpportunity}
                />
              </TabsContent>
              <TabsContent value="airdrop" className="mt-0">
                <OpportunitiesTable
                  opportunities={filteredOpportunities}
                  isLoading={isLoading}
                  onSelectOpportunity={setSelectedOpportunity}
                />
              </TabsContent>
              <TabsContent value="testnet" className="mt-0">
                <OpportunitiesTable
                  opportunities={filteredOpportunities}
                  isLoading={isLoading}
                  onSelectOpportunity={setSelectedOpportunity}
                />
              </TabsContent>
              <TabsContent value="bounty" className="mt-0">
                <OpportunitiesTable
                  opportunities={filteredOpportunities}
                  isLoading={isLoading}
                  onSelectOpportunity={setSelectedOpportunity}
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>

      {/* Detail Modal */}
      <OpportunityDetailModal
        opportunity={selectedOpportunity}
        isOpen={!!selectedOpportunity}
        onClose={() => setSelectedOpportunity(null)}
      />
    </div>
  );
}
