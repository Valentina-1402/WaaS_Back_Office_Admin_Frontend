"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import no_debit from "@/app/assets/no_debit.svg";
import no_credit from "@/app/assets/no_credit.svg";
import { PiWallet } from "react-icons/pi";
import { useRestrictionTypes } from "@/hooks/use-wallet";
import { useMemo } from "react";
import { TbCancel } from "react-icons/tb";
import Image from "next/image";

interface RestrictionOption {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface AccountRestrictionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect?: (option: string) => void;
  setIsConfirmRestrictModalOpen: (option: boolean) => void;
}

export function RestrictionModal({
  open,
  onOpenChange,
  onSelect,
  setIsConfirmRestrictModalOpen,
}: AccountRestrictionModalProps) {
  const { restrictionTypes, isLoading } = useRestrictionTypes();

  const mapRestrictionTypeData = useMemo(
    () =>
      restrictionTypes
        ? restrictionTypes?.data?.map((item: RestrictionOption) => {
            return {
              id: item.id,
              name: item.description,
              description:
                item.name === "PND"
                  ? "If you chose this form of restriction, user would not be able to send money out of their account ONLY"
                  : item.name === "PNC"
                  ? "If you chose this form of restriction, user would not be able to receive money into their account ONLY"
                  : "If you chose this form of restriction, user would not be able to receive or send money on this account",
              icon:
                item.name === "PND" ? (
                  <Image src={no_debit} alt="" />
                ) : item.name === "PNC" ? (
                  <Image src={no_credit} alt="" />
                ) : (
                  <TbCancel />
                ),
              color:
                item.name === "PND"
                  ? ""
                  : item.name === "PNC"
                  ? "text-green-500 bg-green-50"
                  : "text-purple-500 bg-purple-50",
            };
          })
        : [],
    [restrictionTypes]
  );

  const handleSelect = (option: any) => {
    setIsConfirmRestrictModalOpen(true);
    if (onSelect) {
      onSelect(option);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0">
        <div className="p-6">
          <div className="flex items-start mb-4">
            <PiWallet className="h-6 w-6 text-red-500" />{" "}
          </div>

          <DialogHeader className="mb-6 text-left">
            <DialogTitle className="text-xl font-semibold">
              Select how you would want to restrict this account
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {mapRestrictionTypeData?.map((option: RestrictionOption) => (
              <div
                key={option.id}
                className="border-b border-gray-200 pb-4 last:border-0 last:pb-0"
                onClick={() => handleSelect(option)}
              >
                <div className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-full p-1.5 ${option.color}`}>
                      {option.icon}
                    </div>
                    <span className="font-medium">{option.name}</span>
                  </div>
                  <svg
                    width="25"
                    height="24"
                    viewBox="0 0 25 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      opacity="0.2"
                      d="M9.5 4.5L17 12L9.5 19.5L9.5 4.5Z"
                      fill="#47536C"
                    />
                    <path
                      d="M9.21313 3.80757C9.07607 3.86431 8.95892 3.96041 8.87648 4.08373C8.79405 4.20705 8.75003 4.35205 8.75 4.50038L8.75 19.5004C8.74988 19.6488 8.79381 19.7939 8.87621 19.9174C8.95861 20.0408 9.07579 20.137 9.21291 20.1939C9.35002 20.2507 9.50092 20.2655 9.64648 20.2365C9.79204 20.2075 9.92573 20.136 10.0306 20.031L17.5306 12.531C17.6004 12.4614 17.6557 12.3786 17.6934 12.2876C17.7312 12.1965 17.7506 12.0989 17.7506 12.0004C17.7506 11.9018 17.7312 11.8042 17.6934 11.7132C17.6557 11.6221 17.6004 11.5394 17.5306 11.4698L10.0306 3.96976C9.92568 3.8649 9.79199 3.79353 9.64648 3.76466C9.50096 3.73579 9.35015 3.75072 9.21313 3.80757ZM15.9397 12.0004L10.25 17.6901V6.3107L15.9397 12.0004Z"
                      fill="#47536C"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 mt-2 ml-9 text-sm">
                  {option.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              className="w-full border-primary rounded-[15px] py-6"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
