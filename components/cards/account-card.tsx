import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, EyeOff, ArrowUpRight } from "lucide-react";
import { formatNumber } from "@/utils/helpers";
import Link from "next/link";

interface AccountCardProps {
  accountNumber?: string;
  accountName: string;
  balance: string | number;
  creditsToday?: string | number;
  isDefault?: boolean;
  link?: string;
  className?: string;
  variant?: "default" | "secondary";
}

export function AccountCard({
  accountNumber,
  accountName,
  balance,
  creditsToday,
  isDefault = false,
  link,
  className = "",
  variant = "default",
}: AccountCardProps) {
  const [isAccountMasked, setIsAccountMasked] = useState(true);

  const getDisplayAccountNumber = (accountNumber: string) =>
    isAccountMasked ? `******${accountNumber?.slice(-4)}` : accountNumber;

  const formatCurrency = (amount: string | number) => {
    return `₦ ${formatNumber(amount)}`;
  };

  const getCardStyles = () => {
    if (variant === "default") {
      return {
        background: "linear-gradient(135deg, #6850F7 0%, #121B7D 100%)",
        color: "white",
      };
    }
    return {
      background: "linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%)",
      color: "#1f2937",
    };
  };

  const getTextColor = () => {
    return variant === "default" ? "text-white" : "text-gray-900";
  };

  const getSubtextColor = () => {
    return variant === "default" ? "text-white/90" : "text-gray-600";
  };

  const getButtonStyles = () => {
    if (variant === "default") {
      return "bg-white text-primary hover:bg-gray-50 shadow-sm";
    }
    return "bg-primary text-white hover:bg-primary";
  };

  return (
    <Card
      className={`relative overflow-hidden border-none shadow-sm rounded-[15px] p-6 flex flex-col justify-between min-w-[350px] h-[200px] ${className}`}
      style={getCardStyles()}
    >
      {isDefault && (
        <Badge className="absolute top-4 right-4 bg-[#FFEB99] text-[#1F1F1F] text-xs font-semibold px-2 py-1 rounded-[4px] hover:bg-[#FFEB99]">
          Default
        </Badge>
      )}

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-medium ${getTextColor()}`}>
            Acc. No.: {accountNumber && getDisplayAccountNumber(accountNumber)}
          </p>
          <button
            onClick={() => setIsAccountMasked(!isAccountMasked)}
            className={`${
              variant === "default"
                ? "text-white/80 hover:text-white"
                : "text-gray-500 hover:text-gray-700"
            } transition-colors`}
          >
            {isAccountMasked ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
      <div className="flex justify-between">
        <div>
          <div className="mt-4">
            <p className={`font-medium text-base ${getTextColor()}`}>
              {accountName}
            </p>
          </div>

          <div className="mt-4">
            <p className={`text-3xl font-medium mb-2 ${getTextColor()}`}>
              {formatCurrency(balance)}
            </p>
            <p className={`text-sm ${getSubtextColor()}`}>
              Credits Today: {formatCurrency(creditsToday || "0")}
            </p>
          </div>
        </div>

        <div className="flex justify-end mt-auto pt-4">
          {link ? (
            <Link href={link}>
              <Button
                className={`rounded-[8px] font-bold text-sm flex items-center gap-2 px-4 py-2 ${getButtonStyles()}`}
              >
                View <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : (
            <Button
              className={`rounded-[8px] font-bold text-sm flex items-center gap-2 px-4 py-2 ${getButtonStyles()}`}
            >
              View <ArrowUpRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
