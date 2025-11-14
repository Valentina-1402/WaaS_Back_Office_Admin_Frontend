"use client";

import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PiUserList } from "react-icons/pi";
import { Input } from "../ui/input";
import CustomCheckbox from "../custom-inputs/custom-checkbox";

interface AddMoneyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;

  description?: string;

  confirmText?: string;

  cancelText?: string;

  icon?: ReactNode;

  confirmButtonClassName?: string;
}

export default function AddMoneyModal({
  open,
  onOpenChange,
  onConfirm,
  icon = <PiUserList className="h-6 w-6 text-red-500" />,
  title = "Are you sure you want to deactivate this organization?",
  description = "By confirming this action, this organization will be subsequently deactivated.",
  confirmText = "Deactivate",
  cancelText = "Cancel",
  confirmButtonClassName = "bg-purple-500 hover:bg-purple-600",
}: AddMoneyModalProps) {
  const amount = 0;

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-md p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-start">{icon}</div>

            <DialogHeader className="mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-semibold">
                {title}
              </DialogTitle>
            </DialogHeader>

            <Input
              // {...register("amount")}
              name="amount"
              label="input amount"
              autoComplete={`off`}
              // error={errors.email?.message}
              placeholder="NGN"
              labelClass="text-muted-foreground text-base font-medium"
              className="rounded-[15px] h-12 border-[1px] border-border-two mb-3"
            />

            <CustomCheckbox
              label={`I would like to Zeroize NGN${amount.toFixed(2)} this`}
            />
            <div className="mt-6 space-y-3">
              <Button
                className="w-full bg-primary text-white py-6 rounded-[15px]"
                onClick={onConfirm}
              >
                {confirmText}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
