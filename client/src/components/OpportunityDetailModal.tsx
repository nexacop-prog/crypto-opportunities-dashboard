import { ExternalLink, X } from "lucide-react";
import { RiskBadge } from "./RiskBadge";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Opportunity } from "../../../drizzle/schema";

interface OpportunityDetailModalProps {
  opportunity: Opportunity | null;
  isOpen: boolean;
  onClose: () => void;
}

export function OpportunityDetailModal({
  opportunity,
  isOpen,
  onClose,
}: OpportunityDetailModalProps) {
  if (!opportunity) return null;

  const typeColors = {
    airdrop: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    testnet: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    bounty: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${typeColors[opportunity.type]}`}>
              {opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1)}
            </span>
            {opportunity.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Risk */}
          <div className="flex flex-wrap gap-3">
            <StatusBadge status={opportunity.status} />
            <RiskBadge level={opportunity.riskLevel} />
          </div>

          {/* Description */}
          {opportunity.description && (
            <div>
              <h3 className="font-semibold text-sm mb-2">Description</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {opportunity.description}
              </p>
            </div>
          )}

          {/* Reward Information */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-3">Reward Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Reward Amount</p>
                <p className="font-medium">
                  {opportunity.rewardAmount || "Varies"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Reward Type</p>
                <p className="font-medium">
                  {opportunity.rewardType || "Not specified"}
                </p>
              </div>
            </div>
          </div>

          {/* Participation Instructions */}
          {opportunity.participationInstructions && (
            <div>
              <h3 className="font-semibold text-sm mb-2">How to Participate</h3>
              <div className="bg-muted/30 rounded-lg p-4 text-sm whitespace-pre-wrap leading-relaxed">
                {opportunity.participationInstructions}
              </div>
            </div>
          )}

          {/* Additional Notes */}
          {opportunity.notes && (
            <div>
              <h3 className="font-semibold text-sm mb-2">Additional Notes</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {opportunity.notes}
              </p>
            </div>
          )}

          {/* Source Information */}
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-sm mb-3">Source & Verification</h3>
            {opportunity.sourceUrl ? (
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Source</p>
                  <p className="text-sm font-medium">{opportunity.sourceTitle || "External Link"}</p>
                </div>
                <a
                  href={opportunity.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-md bg-accent text-accent-foreground hover:opacity-90 transition-opacity text-sm font-medium"
                >
                  Visit Source
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No source information available
              </p>
            )}
          </div>

          {/* Last Updated */}
          <div className="text-xs text-muted-foreground border-t border-border pt-4">
            Last updated: {new Date(opportunity.updatedAt).toLocaleDateString()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
