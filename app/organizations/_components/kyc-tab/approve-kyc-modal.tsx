"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePathname } from "next/navigation";

interface ApproveKycModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  handleSave?: () => void;
  refetchOrganization?: () => void;
  confirmText?: string;
}

interface ApproveKycFormData {
  reason: string;
}

export default function ApproveKycModal({
  open,
  onOpenChange,
  title,
  confirmText = "Approve KYC Request",
}: ApproveKycModalProps) {
  const pathname = usePathname();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const handleRequestModification = (data: ApproveKycFormData) => {};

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
          <DialogHeader className="flex items-center px-6 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
            <DialogTitle className="text-xl font-medium">{title}</DialogTitle>
            <p className="text-sm text-muted-foreground text-center">
              Are you sure you want to approve this KYC submission? You won’t be
              able to reverse this.
            </p>
          </DialogHeader>

          <DialogFooter className=" p-4">
            <div className="flex justify-center w-full gap-2">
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
                className="rounded-[15px] bg-primary hover:bg-primary"
                // disabled={isSubmitting}
                // loading={}
                loadingText={confirmText}
              >
                {confirmText}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
