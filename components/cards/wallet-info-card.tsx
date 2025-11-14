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
  accountNumber?: string;
  walletId: any;
}

export function WalletInfoCard({ accountNumber, walletId }: WalletCardProps) {
  const [isMasked, setIsMasked] = useState(true);

  const getDisplayNumber = () =>
    isMasked ? `******${accountNumber?.slice(-4)}` : accountNumber;

  return (
    <Card className="relative overflow-hidden bg-secondary-foreground border-none shadow-sm rounded-[10px] p-5 flex flex-col justify-between">
      <div className="grid gap-y-6">
        <div className="flex items-end gap-x-2">
          <div className="grid gap-y-2">
            <p className="text-primary-text text-sm font-medium">Wallet ID</p>
            <p className="text-primary text-sm font-semibold">{walletId}</p>
          </div>
        </div>
        <div className="flex items-end gap-x-2">
          <div className="grid gap-y-2">
            <p className="text-primary-text text-sm font-medium">
              Account Number
            </p>
            <p className="text-primary-text text-sm font-semibold">
              {accountNumber && getDisplayNumber()}
            </p>
          </div>

          <TbEyeOff
            size={20}
            onClick={() => setIsMasked(!isMasked)}
            className="cursor-pointer"
          />
        </div>
      </div>
    </Card>
  );
}
