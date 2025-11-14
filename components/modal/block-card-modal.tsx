"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OrganizationCardData } from "@/types";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { blockCardSchema } from "@/utils/schema/cards-schema";

interface BlockCardModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cardData: OrganizationCardData | null;
  onBlockCard: ({ data }: any) => void;
  isBlocking?: boolean;
}

export function BlockCardModal({
  open,
  onOpenChange,
  cardData,
  onBlockCard,
  isBlocking = false,
}: BlockCardModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isValid, errors },
    watch,
  } = useForm({
    resolver: useYupValidationResolver(blockCardSchema),
    mode: "onChange",
    defaultValues: {
      // blockReason: "",
      cardPan: "",
    },
  });

  const handleBlockCard = () => {
    onBlockCard(watch());
  };

  const handleCancel = () => {
    onOpenChange(false);
    reset();
  };

  // Extract last 4 digits from card PAN
  const getLastFourDigits = (cardPAN: string) => {
    const match = cardPAN.match(/\*{8}(\d{4})$/);
    return match ? match[1] : "****";
  };

  if (!cardData) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Block Card?
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-6">
            This will stop all transactions on this card ending in{" "}
            <span className="font-semibold">
              {getLastFourDigits(cardData.cardPAN)}
            </span>
            .
          </p>

          <form onSubmit={handleSubmit(handleBlockCard)} className="w-full">
            <div className="space-y-3">
              <Input
                {...register("cardPan")}
                name="cardPan"
                label="Card PAN"
                error={errors?.cardPan?.message}
                labelClass="text-muted-foreground"
                className="rounded-[15px] h-12 border-[1px] border-border-two"
              />
            </div>
            {/* <div className="space-y-3">
              <Textarea
                {...register("blockReason")}
                name="blockReason"
                label="Block Reason"
                error={errors?.blockReason?.message}
                labelClass="text-muted-foreground"
                className="rounded-[15px] h-12 border-[1px] border-border-two"
              />
            </div> */}
          </form>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="outline"
            onClick={handleCancel}
            disabled={isBlocking}
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-[10px]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleBlockCard}
            disabled={isBlocking || !isValid}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-[10px]"
          >
            {isBlocking ? "Blocking..." : "Block Card"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
