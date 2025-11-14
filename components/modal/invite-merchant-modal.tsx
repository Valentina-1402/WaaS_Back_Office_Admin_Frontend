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
import { useCardInvite } from "@/hooks/use-cards";

interface InviteMerchantFormData {
  organizationId: string;
  email: string;
}

interface InviteMerchantModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteMerchantModal({
  open,
  onOpenChange,
}: InviteMerchantModalProps) {
  const { inviteCardUser, isLoading, isSuccess } = useCardInvite();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<InviteMerchantFormData>({
    mode: "onChange",
  });

  const onSubmit = (data: InviteMerchantFormData) => {
    inviteCardUser({
      email: data.email,
      organizationId: data.organizationId,
    });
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
  }, [isSuccess]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-left">
          <DialogTitle className="text-2xl font-bold text-black">
            Invite to Card Operations
          </DialogTitle>
          <p className="text-sm text-gray-600 mt-2">
            Enter a valid email to invite a merchant to the Card Operations Hub
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            {/* Organization ID Field */}
            <div className="space-y-2">
              <Label
                htmlFor="organizationId"
                className="text-sm font-medium text-black"
              >
                Organization ID <span className="text-red-500">*</span>
              </Label>
              <Input
                id="organizationId"
                {...register("organizationId", {
                  required: "Organization ID is required",
                  minLength: {
                    value: 3,
                    message: "Organization ID must be at least 3 characters",
                  },
                })}
                placeholder="Enter Organization ID"
                className="h-12 rounded-[10px] border-gray-300 focus:border-primary focus:ring-primary"
                error={errors.organizationId?.message}
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-black">
                Email <span className="text-red-500">*</span>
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
              {isLoading ? "Sending..." : "Send Invite"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
