import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface FilterPanelProps {
  search: string;
  onSearchChange: (value: string) => void;
  type: string | undefined;
  onTypeChange: (value: string | undefined) => void;
  riskLevel: string | undefined;
  onRiskLevelChange: (value: string | undefined) => void;
  onReset: () => void;
}

export function FilterPanel({
  search,
  onSearchChange,
  type,
  onTypeChange,
  riskLevel,
  onRiskLevelChange,
  onReset,
}: FilterPanelProps) {
  const hasActiveFilters = search || type || riskLevel;

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div>
        <label className="text-sm font-medium block mb-2">Search</label>
        <Input
          placeholder="Search opportunities..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium block mb-2">Type</label>
          <Select
            value={type || "all"}
            onValueChange={(value) =>
              onTypeChange(value === "all" ? undefined : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="airdrop">Airdrops</SelectItem>
              <SelectItem value="testnet">Testnets</SelectItem>
              <SelectItem value="bounty">Bounties</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium block mb-2">Risk Level</label>
          <Select
            value={riskLevel || "all"}
            onValueChange={(value) =>
              onRiskLevelChange(value === "all" ? undefined : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All Risk Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="low">Low Risk</SelectItem>
              <SelectItem value="medium">Medium Risk</SelectItem>
              <SelectItem value="high">High Risk</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
