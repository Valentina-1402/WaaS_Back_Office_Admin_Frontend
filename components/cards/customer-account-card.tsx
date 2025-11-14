"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PiArrowUpRightBold } from "react-icons/pi";
import { TbEyeOff } from "react-icons/tb";
import { useState } from "react";
import Link from "next/link";
import { formatNumber } from "@/utils/helpers";

interface CustomerAccountCardProps {
  walletName: string;
  accountNumber: string;
  tierLevel?: string | number;
  balance: string | number;
  creditToday?: string | number;
  walletId: string;
  organizationId: any;
}

export function CustomerAccountCard({
  walletName,
  accountNumber,
  tierLevel,
  balance,
  creditToday,
  walletId,
  organizationId,
}: CustomerAccountCardProps) {
  const [isMasked, setIsMasked] = useState(true);

  const getDisplayNumber = () =>
    isMasked ? `******${accountNumber?.slice(-4)}` : accountNumber;

  return (
    <Card className="relative overflow-hidden bg-secondary-foreground border-none shadow-sm rounded-[10px] p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-x-2">
          <div className="grid gap-y-4">
            <p className="text-primary-text text-sm font-medium">
              Acc. No.: {accountNumber && getDisplayNumber()}
            </p>
            <p className="text-primary-text font-medium">{walletName}</p>
          </div>
          {accountNumber && (
            <TbEyeOff
              size={20}
              onClick={() => setIsMasked(!isMasked)}
              className="cursor-pointer"
            />
          )}
        </div>
        <p className="bg-status-bg-active px-3 py-[6px] rounded-[4px] text-sm font-medium">
          Tier {tierLevel}
        </p>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-primary-text font-medium text-sm">
            CREDITS today: ₦ {creditToday}
          </p>
        </div>
        <Link href={`/organizations/${organizationId}/wallets/${walletId}`}>
          <Button className="bg-primary p-4 rounded-[8px] font-bold text-sm">
            View <PiArrowUpRightBold size={20} />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
