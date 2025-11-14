"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { PiCheckFatDuotone } from "react-icons/pi";

interface CorporateCustomerApprovalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: ApprovalFormData) => void;
  customerName?: string;
  isLoading?: boolean;
}

interface ApprovalFormData {
  message: string;
}

export default function CorporateCustomerApprovalModal({
  open,
  onOpenChange,
  onConfirm,
  customerName = "Corporate Customer",
  isLoading = false,
}: CorporateCustomerApprovalModalProps) {
  const handleApproval = (data: ApprovalFormData) => {
    onConfirm(data);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0 rounded-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <DialogHeader className="px-6 py-4 mt-4 mb-3 space-y-2 text-left">
            <div className="">
              <div className="w-10 h-10">
                <PiCheckFatDuotone size={25} color="hsl(var(--primary))" />
              </div>
              <DialogTitle className="text-xl font-semibold">
                Are you sure you want to approve this Corporate Customer?
              </DialogTitle>
            </div>
          </DialogHeader>
          {/* <div className="px-6 mb-4 space-y-4">
              <div className="grid mt-4">
                <Label
                  htmlFor="message"
                  className="text-base font-medium mb-2 flex items-center"
                >
                  Approval Message
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  {...register("message")}
                  id="message"
                  placeholder="Please provide an approval message"
                  className="rounded-[15px] min-h-[120px] border-[1px] border-border-two"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div> */}
          <DialogFooter className="p-4 flex-row justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              className="rounded-[15px] border-gray-300 text-gray-700"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleApproval}
              className="rounded-[15px] bg-[#037921] hover:bg-[#037921] text-white"
              loading={isLoading}
              loadingText="Approving..."
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
