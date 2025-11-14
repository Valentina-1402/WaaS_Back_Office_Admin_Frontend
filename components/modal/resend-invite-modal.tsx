"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useResendCardInvite } from "@/hooks/use-cards";

interface ResendInviteFormData {
  email: string;
}

interface ResendInviteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationName?: string;
}

export function ResendInviteModal({
  open,
  onOpenChange,
  organizationName,
}: ResendInviteModalProps) {
  const { resendCardInvite, isLoading, isSuccess } = useResendCardInvite();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ResendInviteFormData>({
    mode: "onChange",
  });

  const onSubmit = (data: ResendInviteFormData) => {
    resendCardInvite(data.email);
  };

  const handleCancel = () => {
    onOpenChange(false);
    reset();
  };

  // Close modal on successful submission
  useEffect(() => {
    if (isSuccess) {
      onOpenChange(false);
      reset();
    }
  }, [isSuccess, onOpenChange, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl font-bold text-black">
            Resend Card User Invite
          </DialogTitle>
          <p className="text-sm text-gray-600 mt-2">
            {organizationName
              ? `Resend invitation for ${organizationName}`
              : "Enter the email address to resend the card user invitation"}
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-black">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
                placeholder="Enter email address"
                className="h-12 rounded-[10px] border-gray-300 focus:border-primary focus:ring-primary"
                error={errors.email?.message}
              />
            </div>
          </div>

          <DialogFooter className="flex-row justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="h-12 px-6 rounded-[10px] border-primary text-primary bg-white hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isValid || isLoading}
              className="h-12 px-6 rounded-[10px] bg-primary hover:bg-primary text-white"
            >
              {isLoading ? "Resending..." : "Resend Invite"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
