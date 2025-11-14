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
import balance_card_svg from "@/app/assets/balance_card_svg.svg";
import { DropdownComponent } from "../dropdown/dropdown-component";
import { TfiMore } from "react-icons/tfi";

interface BankDetailsCardProps {
  title: string;
  accountNo?: string;
  bankName: string;
  dateOpened?: string;
  type: "available" | "overdraft";
}

export function BankDetailsCard({
  title,
  accountNo,
  bankName,
  dateOpened,
}: BankDetailsCardProps) {
  return (
    <Card className="relative overflow-hidden bg-[#F6F7F8] border-none shadow-sm rounded-[10px]">
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase">{title}</span>
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-medium mb-1">{accountNo}</h2>
          <p className="text-xs text-primary-text mb-6">{bankName}</p>
        </div>

        <button className="text-xs font-medium text-[#1F1D1D] text-end z-50">
          {dateOpened}
        </button>
      </div>

      {/* Decorative card shapes - fixed to match the image */}
      <div className="absolute right-0 bottom-0 pointer-events-none">
        {/* Back card */}
        {/* <Image src={balance_card_svg} alt="shape" /> */}
        <svg
          width="121"
          height="120"
          viewBox="0 0 121 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.5"
            d="M5.51903 40.7937L64.4159 8.31329C70.4142 5.00536 77.7621 9.34435 77.7621 16.1943V220.948C77.7621 225.918 73.7327 229.948 68.7621 229.948H9.86523C4.89467 229.948 0.865234 225.918 0.865234 220.948V48.6747C0.865234 45.3961 2.64809 42.3769 5.51903 40.7937Z"
            fill="white"
          />
          <path
            opacity="0.7"
            d="M49.1636 52.9329L108.061 22.5566C114.051 19.4672 121.186 23.8156 121.186 30.5554V220.947C121.186 225.918 117.156 229.947 112.186 229.947H53.2891C48.3185 229.947 44.2891 225.918 44.2891 220.947V60.9317C44.2891 57.5634 46.17 54.4769 49.1636 52.9329Z"
            fill="#725AC1"
          />
        </svg>
      </div>
    </Card>
  );
}
