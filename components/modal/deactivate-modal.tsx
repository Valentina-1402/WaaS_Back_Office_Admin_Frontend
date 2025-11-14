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

interface DeactivateModalProps {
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

export default function DeactivateModal({
  open,
  onOpenChange,
  onConfirm,
  status,
  icon = <PiUserList className="h-6 w-6 text-red-500" />,
  title = `Are you sure you want to ${
    status === "Active" ? "Deactivate" : "Activate"
  } this organization?`,
  description = `By confirming this action, this organization will be subsequently ${
    status === "Active" ? "deactivated" : "activated"
  }.`,
  confirmText = status === "Active" ? "Deactivate" : "Activate",
  cancelText = "Cancel",
  isLoading,
  confirmButtonClassName = "bg-purple-500 hover:bg-purple-600",
}: DeactivateModalProps) {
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
                className="w-full bg-primary text-white py-6 rounded-[15px]"
                onClick={onConfirm}
                loading={isLoading}
                loadingText={confirmText}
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
