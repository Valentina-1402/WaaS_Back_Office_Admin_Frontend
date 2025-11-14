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
import { PiArrowUpRightBold, PiCodesandboxLogo } from "react-icons/pi";
import { TbEyeOff } from "react-icons/tb";
import { useState } from "react";
import Link from "next/link";
import { formatNumber } from "@/utils/helpers";

interface WalletCardProps {
  walletName: string;
  accountNumber?: string;
  tierLevel?: string | number;
  balance: string | number;
  creditToday?: string | number;
  walletId?: string;
  link?: any;
  showAccount?: boolean;
  showButton?: boolean;
}

export function WalletCard({
  walletName,
  accountNumber,
  tierLevel,
  balance,
  creditToday,
  link,
  showAccount = true,
  showButton = true,
}: WalletCardProps) {
  const [isMasked, setIsMasked] = useState(true);

  const getDisplayNumber = () =>
    isMasked ? `******${accountNumber?.slice(-4)}` : accountNumber;

  return (
    <Card className="relative overflow-hidden bg-secondary-foreground border-none shadow-sm rounded-[10px] p-5 flex flex-col justify-between w-full">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-x-2">
          <div className="grid gap-y-4">
            {showAccount && (
              <div className="flex items-center gap-x-2">
                <p className="text-primary-text text-sm font-medium">
                  Acc. No.: {accountNumber && getDisplayNumber()}
                </p>
                <span>
                  {accountNumber && (
                    <TbEyeOff
                      size={20}
                      onClick={() => setIsMasked(!isMasked)}
                      className="cursor-pointer"
                    />
                  )}
                </span>
              </div>
            )}
            <p className="text-primary-text font-medium">{walletName}</p>
          </div>
        </div>

        <p className="bg-[#FFEB99] px-3 py-[6px] rounded-[4px] text-sm font-medium">
          Tier {tierLevel}
        </p>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-medium mb-4 mt-4">
            ₦ {formatNumber(balance)}
          </p>
          <p className="text-primary-text font-medium text-sm">
            CREDITS today: ₦ {creditToday}
          </p>
        </div>
        {showButton && (
          <Link href={link}>
            <Button className="bg-primary p-4 rounded-[8px] font-bold text-sm">
              View <PiArrowUpRightBold size={20} />
            </Button>
          </Link>
        )}
      </div>
    </Card>
  );
}
