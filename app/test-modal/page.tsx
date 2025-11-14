"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InviteMerchantModal } from "@/components/modal/invite-merchant-modal";

export default function TestModalPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Invite Merchant Modal</h1>
      <p className="mb-4">Click the button below to test the modal:</p>

      <Button
        onClick={() => setIsModalOpen(true)}
        className="bg-primary hover:bg-primary/90 text-white"
      >
        Open Invite Merchant Modal
      </Button>

      <InviteMerchantModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
