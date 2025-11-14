"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useForm, Controller } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { documentModificationSchema } from "@/utils/schema/files-schema";
import { useApproveBusinessName, useApproveFiles } from "@/hooks/use-file";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

interface DocumentModificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  handleSave?: () => void;
  refetchOrganization?: () => void;
  confirmText?: string;
}

interface DocumentModificationFormData {
  // idCard: boolean;
  // memart: boolean;
  // cacDocument: boolean;
  // utilityBill: boolean;
  // boardResolution: boolean;
  reason: string;
}

export default function DocumentModificationModal({
  open,
  onOpenChange,
  refetchOrganization = () => null,
  title = "Request modification for verification documents?",
  confirmText = "Request Modification",
}: DocumentModificationModalProps) {
  const pathname = usePathname();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, isValid, errors },
  } = useForm<DocumentModificationFormData>({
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

  // const {
  //   approveBusinessName,
  //   isLoading: isLoadingApprove,
  //   isError: isErrorApprove,
  //   isSuccess,
  // } = useApproveBusinessName(organizationId);

  const {
    approveFile,
    isLoading: isLoadingApprove,
    isError: isErrorApprove,
    isSuccess,
  } = useApproveFiles(organizationId);

  const handleRequestModification = (data: DocumentModificationFormData) => {
    approveFile({ isApproved: false, reason: data?.reason });
  };

  useEffect(() => {
    if (isSuccess) {
      onOpenChange(false);
      toast.success("Business documents modification requested.");
      refetchOrganization();
    }
  }, [isSuccess]);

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
              {/* <p className="text-sm text-muted-foreground">
                Select the documents that need modification.
              </p> */}
            </DialogHeader>
            <div className="px-6 mb-4 space-y-4">
              {/* <div className="space-y-4">
                <DocumentCheckbox
                  control={control}
                  name="idCard"
                  label="ID Card"
                />
                <DocumentCheckbox
                  control={control}
                  name="memart"
                  label="Memart"
                />
                <DocumentCheckbox
                  control={control}
                  name="cacDocument"
                  label="CAC Document"
                />
                <DocumentCheckbox
                  control={control}
                  name="utilityBill"
                  label="Utility Bill"
                />
                <DocumentCheckbox
                  control={control}
                  name="boardResolution"
                  label="Board Resolution"
                />
              </div> */}

              <div className="grid mt-4">
                <Label
                  htmlFor="message"
                  className="text-base font-medium mb-2 flex items-center"
                >
                  Message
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
                className="rounded-[15px] bg-primary"
                disabled={!isValid || isSubmitting}
                loading={isLoadingApprove}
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

// Helper component for document checkboxes
function DocumentCheckbox({
  control,
  name,
  label,
}: {
  control: any;
  name: keyof DocumentModificationFormData;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#DFDFDF]">
      <Label htmlFor={name} className="text-base font-medium">
        {label}
      </Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Checkbox
            id={name}
            checked={field.value}
            onCheckedChange={field.onChange}
            className="h-5 w-5 rounded-[6px] border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
        )}
      />
    </div>
  );
}
