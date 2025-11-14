"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "../ui/separator";
import { usePayoutAccountById } from "@/hooks/use-payout-accounts";
import moment from "moment";
import { Oval } from "react-loader-spinner";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";

interface PayoutActivationRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApprove: () => void;
  onReject: (reason: string) => void;
  payoutAccountId?: string;
  isLoading?: boolean;
}

export default function PayoutActivationRequestModal({
  open,
  onOpenChange,
  onApprove,
  onReject,
  payoutAccountId,
  isLoading: isLoadingUpdatePayout,
}: PayoutActivationRequestModalProps) {
  const { payoutAccount, isLoading, error, refetch } =
    usePayoutAccountById(payoutAccountId);

  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const account = payoutAccount?.data;
  const organisationId = account?.organizationId || "-";
  const organisationName = account?.organizationName || "-";
  const requestDate = account?.dateCreated
    ? moment(account.dateCreated).format("DD MMM, YYYY")
    : "N/A";
  const approvalDate = account?.dateUpdated
    ? moment(account.dateUpdated).format("DD MMM, YYYY")
    : "N/A";
  const bankName = account?.bankName || "-";
  const accountNumber = account?.accountNumber || "-";
  const accountName = account?.accountName || "-";
  const isActionDisabled =
    isLoading ||
    !!error ||
    !account?.id ||
    (account?.status || "").toLowerCase() !== "pending";

  const handleOpenRejectDialog = () => {
    if (isActionDisabled) return;
    setRejectReason("");
    setIsRejectDialogOpen(true);
  };

  const handleSubmitReject = () => {
    const reason = rejectReason.trim();
    if (!reason || reason.length < 3) return; // simple guard
    onReject(reason);
  };

  useEffect(() => {
    if (!open) {
      setIsRejectDialogOpen(false);
      setRejectReason("");
    }
  }, [open]);
  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <DialogHeader className="px-6 py-4 border-b border-[#DFDFDF] mt-4 space-y-2 text-left">
            <DialogTitle className="text-xl font-semibold">
              Payout Activation Request
            </DialogTitle>
          </DialogHeader>

          <div className="px-6 py-4">
            {isLoading ? (
              <div className="w-full p-8 bg-background flex items-center justify-center">
                <Oval
                  height={40}
                  width={40}
                  color={"hsl(var(--primary))"}
                  visible={true}
                  ariaLabel="oval-loading"
                  secondaryColor={"hsl(var(--muted-foreground))"}
                  strokeWidth={2}
                  strokeWidthSecondary={2}
                />
              </div>
            ) : error ? (
              <div className="border border-red-200 bg-red-50 text-red-700 rounded-[10px] p-4">
                <p className="text-sm font-medium">
                  Failed to load payout account.
                </p>
                <p className="text-sm mt-1">
                  {(error as any)?.message || "Please try again."}
                </p>
                <div className="mt-3 flex justify-end">
                  <Button variant="outline" onClick={() => refetch?.()}>
                    Retry
                  </Button>
                </div>
              </div>
            ) : !account?.id ? (
              <div className="border border-[#F0F0F0] bg-[#FAFAFA] rounded-[10px] p-5">
                <p className="text-sm text-muted-foreground">
                  No payout account selected. Choose an account to review the
                  activation request.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
                      <span className="text-white text-xs">SF</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{organisationName}</p>
                      <p className="text-sm">Org. ID: {organisationId}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 mb-4">
                    <div className="flex items-center gap-x-3">
                      <p className="text-sm text-muted-foreground">
                        Request Date:
                      </p>
                      <p className="text-sm font-medium">{requestDate}</p>
                    </div>
                    <div className="flex items-center gap-x-3">
                      <p className="text-sm text-muted-foreground">
                        Approval Date:
                      </p>
                      <p className="text-sm font-medium">{approvalDate}</p>
                    </div>
                  </div>
                </div>

                <div className="border border-[#F0F0F0] pt-4 mb-4 bg-[#FAFAFA] rounded-[10px] p-5">
                  <h3 className="text-md text-primary-text font-semibold mb-3">
                    Payout Account
                  </h3>
                  <Separator className="bg-[#D9D9D9] mt-4 mb-4" />
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Payout Bank
                      </p>
                      <p className="text-sm font-medium">{bankName}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Account Number
                      </p>
                      <p className="text-sm font-medium">{accountNumber}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-sm text-muted-foreground">
                        Account Name
                      </p>
                      <p className="text-sm font-medium">{accountName}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              className="rounded-[15px] border-red-500 text-red-500 hover:bg-transparent"
              onClick={handleOpenRejectDialog}
              disabled={isActionDisabled}
            >
              Reject Request
            </Button>
            <Button
              type="button"
              className="rounded-[15px] bg-primary"
              onClick={onApprove}
              loading={isLoadingUpdatePayout}
              loadingText="Approving..."
              disabled={isActionDisabled}
            >
              Approve Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Reason Modal */}
      <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
        <DialogContent
          className="sm:max-w-md p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <DialogHeader className="mt-1 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-semibold">
                Add Rejection Reason
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-2">
              <Textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Provide a clear reason for rejecting this payout activation request"
                className="min-h-[120px] resize-y rounded-[12px]"
              />
              <p className="text-xs text-muted-foreground">
                Please provide at least 3 characters.
              </p>
            </div>

            <div className="mt-6 flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setIsRejectDialogOpen(false)}
                className="rounded-[12px]"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitReject}
                className="rounded-[12px] bg-red-600 hover:bg-red-700"
                disabled={rejectReason.trim().length < 3}
                loading={isLoadingUpdatePayout}
                loadingText="Rejecting..."
              >
                Submit Reason & Reject
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
