import { Circle } from "lucide-react";

interface StatusBadgeProps {
  status: "active" | "potential" | "past";
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = {
    active: {
      label: "Active",
      className: "status-active",
    },
    potential: {
      label: "Potential",
      className: "status-potential",
    },
    past: {
      label: "Past",
      className: "status-past",
    },
  };

  const { label, className: badgeClass } = config[status];

  return (
    <div className={`badge ${badgeClass} ${className}`}>
      <Circle className="w-3 h-3 fill-current" />
      <span>{label}</span>
    </div>
  );
}
