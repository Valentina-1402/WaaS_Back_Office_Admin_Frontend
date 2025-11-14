"use client";

import { Card } from "@/components/ui/card";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import ng_flag from "@/app/assets/ng_flag.svg";
import us_flag from "@/app/assets/us_flag.svg";
import cpy_flag from "@/app/assets/cpy_flag.svg";
import cad_flag from "@/app/assets/cad_flag.svg";
import gbp_flag from "@/app/assets/gbp_flag.svg";
import balance_card_svg from "@/app/assets/balance_card_svg.svg";
import { DropdownComponent } from "../dropdown/dropdown-component";
import { TfiMore } from "react-icons/tfi";
import { PiCodesandboxLogo } from "react-icons/pi";

interface BalanceCardProps {
  title: string;
  amount: string;
  tierLevel?: string;
  incomeToday: string;
  currency?: string;
  detailsText?: string;
  isActionable?: boolean;
  type?: "available" | "overdraft" | "currency";
  onViewDetails?: () => void;
  setIsModalOpen?: (item: boolean) => void;
  setIsRestrictModalOpen?: (item: boolean) => void;
}

export function BalanceCard({
  title,
  amount,
  incomeToday,
  tierLevel,
  currency,
  detailsText,
  isActionable = true,
  onViewDetails,
  setIsModalOpen = () => null,
  setIsRestrictModalOpen = () => null,
}: BalanceCardProps) {
  const currencySymbols: Record<string, string> = {
    ngn: "NGN",
    usd: "USD",
    cad: "CAD",
    gbp: "GBP",
    cpy: "CPY",
  };

  const currencyFlags: Record<string, any> = {
    ngn: ng_flag,
    usd: us_flag,
    cad: cad_flag,
    cpy: cpy_flag,
    gbp: gbp_flag,
  };

  // fallback to ngn if currency is not provided
  const selectedCurrency = currency || "ngn";
  const symbol = currencySymbols[selectedCurrency];
  const flag = currencyFlags[selectedCurrency];

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View wallet",
      value: "view",
      onClick: (item: string) => {},
    },
    {
      id: 2,
      title: "Restrict wallet",
      value: "restrict",
      onClick: () => {
        setIsRestrictModalOpen(true);
      },
    },
    {
      id: 3,
      title: "Close wallet",
      value: "close",
      onClick: () => {
        setIsModalOpen(true);
      },
    },
  ];

  return (
    <Card className="relative overflow-hidden bg-secondary-foreground border-none shadow-sm rounded-[10px]">
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            {/* <Image src={flag} alt="nigerian flag" /> */}
            <span className="text-xs font-medium uppercase">{title}</span>
          </div>

          {isActionable ? (
            <DropdownComponent
              icon={<TfiMore size={18} className="cursor-pointer" />}
              dropdownItems={moreDropdownMenu}
              // id={row.getValue("organizationId")}
              contentClass="rounded-[10px] border-gray-200 p-[5px]"
              dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
              headerTitle="Actions"
              triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
            />
          ) : null}
          {tierLevel && (
            <div className="flex items-center gap-x-1">
              <PiCodesandboxLogo color="#1282A2" />
              <p className="text-xs text-primary-text">{tierLevel}</p>
            </div>
          )}
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-medium mb-1">{amount}</h2>
          <p className="text-xs text-primary-text mb-6">
            CREDITS today: {incomeToday}
          </p>
        </div>

        {detailsText && (
          <button
            onClick={onViewDetails}
            className="text-xs font-medium uppercase text-gray-700 underline text-start"
          >
            {detailsText}
          </button>
        )}
      </div>

      {/* Decorative card shapes - fixed to match the image */}
      <div className="absolute right-0 bottom-0 pointer-events-none">
        {/* Back card */}
        <Image src={balance_card_svg} alt="shape" />
      </div>
    </Card>
  );
}
