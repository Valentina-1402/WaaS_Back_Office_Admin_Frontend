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
import { Input } from "@/components/ui/input";

interface InviteOrganizationAssistantModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendInvite?: (email: string) => void;
  isSending?: boolean;
}

export function InviteOrganizationAssistantModal({
  open,
  onOpenChange,
  onSendInvite,
  isSending = false,
}: InviteOrganizationAssistantModalProps) {
  const [email, setEmail] = useState("");

  const handleSendInvite = () => {
    if (onSendInvite && email.trim()) {
      onSendInvite(email.trim());
      setEmail("");
    }
  };

  const handleCancel = () => {
    setEmail("");
    onOpenChange(false);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Invite Organisation Assistant
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-6">
            Enter an email to invite an organisation card assistant.
          </p>

          <div className="space-y-3">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Card Assistant Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address..."
              className="rounded-[10px] border-gray-300 focus:border-primary focus:ring-primary"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="outline"
            onClick={handleCancel}
            disabled={isSending}
            className="border-primary text-primary hover:bg-primary px-4 py-2 rounded-[10px]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSendInvite}
            disabled={isSending || !email.trim() || !isValidEmail(email)}
            className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[10px]"
          >
            {isSending ? "Sending..." : "Send Invite"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
