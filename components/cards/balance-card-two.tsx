import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { formatNumber } from "@/utils/helpers";

interface BalanceCardProps {
  title: string;
  amount: string | number;
  subtitle?: string;
  percentage?: string | number;
  className?: string;
}

export function BalanceCardTwo({
  title,
  amount,
  subtitle,
  percentage,
  className = "",
}: BalanceCardProps) {
  const formatCurrency = (value: string | number) => {
    return `₦ ${formatNumber(value)}`;
  };

  return (
    <Card
      className={`bg-white border border-[#E4E4E4] rounded-[12px] shadow-sm ${className}`}
    >
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h4 className="text-sm font-medium text-primary-text">{title}</h4>
          {percentage && (
            <Badge className="bg-green-100 text-green-800 text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              {percentage}%
            </Badge>
          )}
        </div>
        <p className="text-2xl font-semibold mb-2">{formatCurrency(amount)}</p>
        {subtitle && (
          <p className="text-sm font-medium text-gray-500">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}
