"use client";

import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface IconDropdownProps {
  currency: string;
  tier: string;
  onCurrencyChange?: (currency: string) => void;
  onTierChange?: (tier: string) => void;
  disabled?: boolean;
}

export default function IconDropdown({
  currency = "USD",
  tier = "Tier 2",
  onCurrencyChange,
  onTierChange,
  disabled = false,
}: IconDropdownProps) {
  const [selectedCurrency, setSelectedCurrency] = useState(currency);
  const [selectedTier, setSelectedTier] = useState(tier);

  const handleCurrencyChange = (newCurrency: string) => {
    setSelectedCurrency(newCurrency);
    onCurrencyChange?.(newCurrency);
  };

  const handleTierChange = (newTier: string) => {
    setSelectedTier(newTier);
    onTierChange?.(newTier);
  };

  const getCurrencyFlag = (code: string) => {
    const flags: Record<string, string> = {
      USD: "🇺🇸",
      NGN: "🇳🇬",
      CAD: "🇨🇦",
      GBP: "🇬🇧",
      EUR: "🇪🇺",
    };
    return flags[code] || "🌐";
  };

  return (
    <div className="flex rounded-[15px] overflow-hidden border border-[#B1ABA0] h-10">
      {/* Currency selector (left side) */}

      <div className="flex items-center gap-2 p-4 bg-[#DFDFDF80]">
        <span className="w-5 h-5 rounded-full flex items-center justify-center">
          {getCurrencyFlag(selectedCurrency)}
        </span>
        <span className="font-medium text-sm">{selectedCurrency}</span>
      </div>
      {/* Divider */}
      <div className="w-px bg-gray-200"></div>

      {/* Tier selector (right side) */}
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={disabled}
          className="flex items-center justify-between px-3 py-2 flex-1 min-w-[120px] hover:bg-gray-50 focus:outline-none"
        >
          <span className="text-sm text-gray-700">{selectedTier}</span>
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="border-gray-200 rounded-[15px]"
        >
          <DropdownMenuItem onClick={() => handleTierChange("Tier 1")}>
            Tier 1
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleTierChange("Tier 2")}>
            Tier 2
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleTierChange("Tier 3")}>
            Tier 3
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
