"use client";

import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PiCheckFatDuotone, PiUserList } from "react-icons/pi";
import { cn } from "@/lib/utils";

interface ConfirmModalProps {
  open: boolean;
  isLoading?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;

  description?: string;

  confirmText?: string;

  cancelText?: string;

  status?: string;

  icon?: ReactNode;

  confirmButtonClassName?: string;
}

export default function ConfirmModal({
  open,
  onOpenChange,
  onConfirm,
  status,
  icon = <PiCheckFatDuotone className="h-6 w-6" />,
  title = `Are you sure you want to confirm this action?`,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading,
  confirmButtonClassName,
}: ConfirmModalProps) {
  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-md p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-start">{icon}</div>

            <DialogHeader className="mt-4 space-y-2 text-left">
              <DialogTitle className="text-xl font-semibold">
                {title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {description}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 space-y-3">
              <Button
                className={cn(
                  "w-full bg-primary text-white py-6 rounded-[15px]",
                  confirmButtonClassName
                )}
                onClick={onConfirm}
                loading={isLoading}
                loadingText={confirmText}
              >
                {confirmText}
              </Button>
              <Button
                variant="outline"
                className="w-full border border-primary py-6 rounded-[15px] hover:bg-transparent"
                onClick={() => onOpenChange(false)}
              >
                {cancelText}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
