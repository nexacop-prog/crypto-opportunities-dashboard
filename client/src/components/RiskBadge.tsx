import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";

interface RiskBadgeProps {
  level: "low" | "medium" | "high";
  className?: string;
}

export function RiskBadge({ level, className = "" }: RiskBadgeProps) {
  const config = {
    low: {
      icon: CheckCircle2,
      label: "Low Risk",
      className: "risk-low",
    },
    medium: {
      icon: AlertTriangle,
      label: "Medium Risk",
      className: "risk-medium",
    },
    high: {
      icon: AlertCircle,
      label: "High Risk",
      className: "risk-high",
    },
  };

  const { icon: Icon, label, className: badgeClass } = config[level];

  return (
    <div className={`badge ${badgeClass} ${className}`}>
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </div>
  );
}
