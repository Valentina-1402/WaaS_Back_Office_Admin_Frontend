"use client";

import { X, Check, BarChart2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PiChartLineDuotone, PiXCircleDuotone } from "react-icons/pi";
import { useTransactionById } from "@/hooks/use-transactions";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";

interface TransactionDetailModalProps {
  setOpen: (item: boolean) => void;
  open: boolean;
  transactionId?: string | undefined;
}

export default function TransactionDetailModal({
  setOpen,
  open,
  transactionId,
}: TransactionDetailModalProps) {
  const { transaction, isLoading, error } = useTransactionById(transactionId);

  // const {
  //   amount,
  //   currency,
  //   customerWallet,
  //   customerName,
  //   date,
  //   organization,
  //   remarks,
  //   status,
  //   transactionReference,
  //   transactionType,
  // } = transaction?.data;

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
                {/* <Button
                  variant="ghost"
                  size="icon"
                  className="hover:border-transparent hover:bg-transparent"
                  onClick={() => setOpen(false)}
                >
                  <PiXCircleDuotone size={22} />
                </Button> */}
              </div>
            </DialogHeader>

            <div className="w-[85%] px-6 pb-6 pt-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Organisation Name</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.organization ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Customer Name</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.customerName ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Amount</div>
                  <div className="text-sm font-medium">
                    NGN {formatNumber(transaction?.data?.amount)}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Transaction status</div>
                  <div className="px-3 py-1 bg-green-100 text-green-500 rounded-full text-sm">
                    {transaction?.data?.status?.toLocaleLowerCase() === "active"
                      ? "Successful"
                      : "Unsuccessful"}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="font-medium text-sm">Transaction Ref.</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.transactionReference ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Transaction ID</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.id ?? "-"}
                  </div>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm font-medium">Method</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.transactionType === "C"
                      ? "Credit"
                      : "Debit"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="text-sm font-medium">Remark</div>
                  <div className="text-sm font-medium">
                    {transaction?.data?.remarks}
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
              </div>
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
