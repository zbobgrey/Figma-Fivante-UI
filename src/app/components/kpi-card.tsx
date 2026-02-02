import { Card } from "@/app/components/ui/card";
import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  description?: string;
}

export function KpiCard({ title, value, icon: Icon, trend, description }: KpiCardProps) {
  return (
    <Card className="p-6 border border-border shadow-sm">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-semibold tracking-tight">{value}</p>
          {trend && (
            <p className={`text-sm ${trend.isPositive ? 'text-[#0AA674]' : 'text-red-600'}`}>
              {trend.value}
            </p>
          )}
          {description && (
            <p className="text-xs text-muted-foreground pt-1">{description}</p>
          )}
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </Card>
  );
}
