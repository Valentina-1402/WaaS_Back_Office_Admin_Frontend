"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PiPower } from "react-icons/pi";

interface ActivateDeactivateChargesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  icon?: ReactNode;
  confirmButtonClassName?: string;
  isActivating?: boolean;
}

export default function ActivateDeactivateChargesModal({
  open,
  onOpenChange,
  onConfirm,
  icon = <PiPower className="h-6 w-6 text-blue-500" />,
  title = "Are you sure you want to change the status of this charge?",
  description = "This action will change the active status of the charge.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  confirmButtonClassName = "bg-primary hover:bg-primary/80",
  isActivating = true,
}: ActivateDeactivateChargesModalProps) {
  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-md p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">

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
                className={`w-full text-white py-6 rounded-[15px] ${confirmButtonClassName}`}
                onClick={onConfirm}
                loading={isLoading}
                loadingText={isActivating ? "Activating..." : "Deactivating..."}
              >
                {confirmText}
              </Button>
              <Button
                variant="outline"
                className="w-full border border-primary py-6 rounded-[15px]"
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
