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
import { documentModificationSchema } from "@/utils/schema/files-schema";
import { usePathname } from "next/navigation";

interface RejectKycModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  handleSave?: () => void;
  refetchOrganization?: () => void;
  confirmText?: string;
}

interface RejectKycFormData {
  reason: string;
}

export default function RejectKycModal({
  open,
  onOpenChange,
  title,
  confirmText = "Reject KYC Request",
}: RejectKycModalProps) {
  const pathname = usePathname();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, isValid, errors },
  } = useForm<RejectKycFormData>({
    resolver: useYupValidationResolver(documentModificationSchema),
    mode: "onChange",
    defaultValues: {
      // idCard: true,
      // memart: false,
      // cacDocument: false,
      // utilityBill: false,
      // boardResolution: false,
      reason: "",
    },
  });

  const handleRequestModification = (data: RejectKycFormData) => {};

  // useEffect(() => {
  //   if (isSuccess) {
  //     onOpenChange(false);
  //     toast.success("");
  //     refetchOrganization();
  //   }
  // }, [isSuccess]);

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0 rounded-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleRequestModification)} className="">
            <DialogHeader className="px-6 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium">{title}</DialogTitle>
              <p className="text-sm text-muted-foreground">
                Please provide a detailed reason for rejecting this KYC request.
              </p>
            </DialogHeader>
            <div className="px-6 mb-4 space-y-4">
              <div className="grid mt-4">
                <Label
                  htmlFor="message"
                  className="text-base font-medium mb-2 flex items-center"
                >
                  Reason for Rejection
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Textarea
                  {...register("reason")}
                  id="message"
                  placeholder="Please describe the modifications needed"
                  className="rounded-[15px] min-h-[120px] border-[1px] border-border-two"
                />
                {errors.reason && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.reason.message}
                  </p>
                )}
                {errors.root?.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.root.message}
                  </p>
                )}
              </div>
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-gray-300 text-gray-700"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-[15px] bg-[#B51D14] hover:bg-[#B51D14]"
                disabled={!isValid || isSubmitting}
                // loading={}
                loadingText={confirmText}
              >
                {confirmText}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
