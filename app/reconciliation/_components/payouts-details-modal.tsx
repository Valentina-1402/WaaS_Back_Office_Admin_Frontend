"use client";

import { X, Check, BarChart2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PiChartLineDuotone, PiXCircleDuotone } from "react-icons/pi";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";
import { useGetPayoutById } from "@/hooks/use-monitoring";

interface PayoutsTransactionDetailsModalProps {
  setOpen: (item: boolean) => void;
  open: boolean;
  transactionId?: string | undefined;
}

export default function PayoutsTransactionDetailsModal({
  setOpen,
  open,
  transactionId,
}: PayoutsTransactionDetailsModalProps) {
  const {
    data: transaction,
    isLoading,
    error,
  } = useGetPayoutById(transactionId);

  const providerDetails = JSON.parse(
    transaction?.data?.providerResponseDetails || "{}"
  );

  return (
    <div className="flex items-center justify-center px-4 pb-4">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-xl p-0 overflow-hidden"
          closeButton={false}
        >
          <div className="">
            <DialogHeader className="border-b border-[#DFDFDF] p-4">
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <DialogTitle className="text-xl font-semibold">
                    Transaction Details
                  </DialogTitle>
                  <h3 className="text-primary-text text-xl font-medium">
                    {transaction?.data?.organization ?? "-"}
                  </h3>
                  <h3 className="text-primary-text font-medium">
                    {moment(transaction?.data?.date).format(
                      "DD MMM, YYYY - hh:mm a"
                    )}
                  </h3>
                </div>
              </div>
            </DialogHeader>

            {isLoading ? (
              <div className="w-full flex justify-center items-center">
                <Loader2 className="animate-spin h-6 w-6" />
              </div>
            ) : (
              <div className="w-full px-6 pb-6 pt-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Session ID</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.sessionId ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Organisation ID</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.organizationId ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Organisation Name</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.organizationName ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Transaction Type</div>
                    <div className="text-sm font-medium">Payout</div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Amount</div>
                    <div className="text-sm font-medium">
                      NGN {formatNumber(transaction?.data?.amount)}{" "}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Transaction Status
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.status ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Payment Ref.</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.paymentReference ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Transaction Ref.</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.waasReference}{" "}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Method</div>
                    <div className="font-medium text-sm">
                      {transaction?.data?.method || "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Beneficiary Account Name
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.beneficiaryAccountName ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Beneficiary Account Number
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.beneficiaryAccountNumber ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Date</div>
                    <div className="text-sm font-medium">
                      {moment(transaction?.data?.date).format("DD MMM, YYYY")}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Time</div>
                    <div className="text-sm font-medium">
                      {moment(transaction?.data?.date).format("hh:mm a")}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Remark</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.remarks ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Response Code</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.providerResponseCode ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Debit Account Name
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.debitAccountName ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Debit Account Number
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.debitAccountNumber ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">Debit Bank</div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.debitBank ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Provider Session ID
                    </div>
                    <div className="text-sm font-medium">
                      {providerDetails?.session_id || "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Provider Response Message
                    </div>
                    <div className="text-sm font-medium">
                      {transaction?.data?.providerResponseMessage ?? "-"}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="font-medium text-sm">
                      Provider Response Details
                    </div>
                    <p className="text-sm font-medium text-wrap max-w-[50%] break-all">
                      {transaction?.data?.providerResponseDetails ?? "-"}
                    </p>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
              <Button
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => setOpen(false)}
              >
                Download
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
