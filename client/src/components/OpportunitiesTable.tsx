import { ExternalLink, Loader2 } from "lucide-react";
import { RiskBadge } from "./RiskBadge";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import type { Opportunity } from "../../../drizzle/schema";

interface OpportunitiesTableProps {
  opportunities: Opportunity[];
  isLoading: boolean;
  onSelectOpportunity: (opportunity: Opportunity) => void;
}

export function OpportunitiesTable({
  opportunities,
  isLoading,
  onSelectOpportunity,
}: OpportunitiesTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (opportunities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground mb-2">No opportunities found</p>
        <p className="text-sm text-muted-foreground">
          Try adjusting your filters or search terms
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-4 px-4 font-semibold text-sm">Name</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Type</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Status</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Risk</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Reward</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Source</th>
            <th className="text-left py-4 px-4 font-semibold text-sm">Action</th>
          </tr>
        </thead>
        <tbody>
          {opportunities.map((opp) => (
            <tr
              key={opp.id}
              className="border-b border-border hover:bg-muted/50 transition-colors"
            >
              <td className="py-4 px-4">
                <div className="font-medium text-sm">{opp.name}</div>
              </td>
              <td className="py-4 px-4">
                <span className="text-xs font-medium text-muted-foreground uppercase">
                  {opp.type}
                </span>
              </td>
              <td className="py-4 px-4">
                <StatusBadge status={opp.status} />
              </td>
              <td className="py-4 px-4">
                <RiskBadge level={opp.riskLevel} />
              </td>
              <td className="py-4 px-4">
                <div className="text-sm">
                  {opp.rewardAmount ? (
                    <>
                      <span className="font-medium">{opp.rewardAmount}</span>
                      {opp.rewardType && (
                        <span className="text-muted-foreground ml-1">
                          {opp.rewardType}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-muted-foreground">Varies</span>
                  )}
                </div>
              </td>
              <td className="py-4 px-4">
                {opp.sourceUrl ? (
                  <a
                    href={opp.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline flex items-center gap-1"
                  >
                    <span className="text-xs">Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-muted-foreground text-xs">N/A</span>
                )}
              </td>
              <td className="py-4 px-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectOpportunity(opp)}
                  className="text-xs"
                >
                  Details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
