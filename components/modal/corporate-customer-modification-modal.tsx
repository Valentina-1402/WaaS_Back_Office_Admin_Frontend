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
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";
import { toast } from "sonner";

interface CorporateCustomerModificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: ModificationFormData) => void;
  customerName?: string;
  isLoading?: boolean;
}

interface ModificationFormData {
  message: string;
}

// Yup validation schema for modification message
const modificationSchema = yup.object({
  message: yup.string().required("Modification request message is required"),
});

export default function CorporateCustomerModificationModal({
  open,
  onOpenChange,
  onConfirm,
  customerName = "Corporate Customer",
  isLoading = false,
}: CorporateCustomerModificationModalProps) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    reset,
  } = useForm<ModificationFormData>({
    resolver: yupResolver(modificationSchema),
    mode: "onChange",
    defaultValues: {
      message: "",
    },
  });

  const handleModification = (data: ModificationFormData) => {
    onConfirm(data);
    reset();
  };

  const handleCancel = () => {
    reset();
    onOpenChange(false);
  };

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0 rounded-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleModification)} className="">
            <DialogHeader className="px-6 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium">
                Request modification for verification documents?
              </DialogTitle>
            </DialogHeader>
            <div className="px-6 mb-4 space-y-4">
              <div className="grid mt-4">
                <Label
                  htmlFor="message"
                  className="text-base font-medium mb-2 flex items-center"
                >
                  Modification Request Message
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  {...register("message")}
                  id="message"
                  placeholder="Please describe the modifications needed"
                  className="rounded-[15px] min-h-[120px] border-[1px] border-border-two"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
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
                type="submit"
                className="rounded-[15px] bg-primary hover:bg-primary text-white"
                disabled={!isValid || isSubmitting || isLoading}
                loading={isLoading}
                loadingText="Requesting..."
              >
                Request Modification
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
