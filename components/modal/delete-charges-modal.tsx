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
import { PiTrash } from "react-icons/pi";

interface DeleteChargesModalProps {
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
}

export default function DeleteChargesModal({
  open,
  onOpenChange,
  onConfirm,
  icon = <PiTrash className="h-6 w-6 text-red-500" />,
  title = "Are you sure you want to delete this charge?",
  description = "By confirming this action, this charge will be permanently deleted and cannot be recovered.",
  confirmText = "Delete",
  cancelText = "Cancel",
  isLoading,
  confirmButtonClassName = "bg-red-600 hover:bg-red-700",
}: DeleteChargesModalProps) {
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
                className={`w-full text-white py-6 rounded-[15px] ${confirmButtonClassName}`}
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
