"use client";

import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { exportHTMLToPDF, exportHTMLToPNG } from "@/utils";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";
import { useGetDebitCardTransactionById } from "@/hooks/use-monitoring";
import { useRef } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CardTransactionDetailsModalProps {
  setOpen: (item: boolean) => void;
  open: boolean;
  transactionId?: string | undefined;
}

export default function CardTransactionDetailsModal({
  setOpen,
  open,
  transactionId,
}: CardTransactionDetailsModalProps) {
  const {
    data: transaction,
    isLoading,
    error,
    refetch,
  } = useGetDebitCardTransactionById(transactionId);

  const tnxDetailsRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!tnxDetailsRef.current) return;

    const clone = tnxDetailsRef.current.cloneNode(true) as HTMLElement;
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "-9999px";
    clone.style.maxHeight = "none";
    clone.style.overflow = "visible";
    clone.style.width = "800px";
    clone.style.padding = "1.5rem";
    clone.style.display = "block";

    document.body.appendChild(clone);

    await exportHTMLToPDF(clone, "transaction-details");

    document.body.removeChild(clone);
  };

  const handleDownloadPNG = async () => {
    if (!tnxDetailsRef.current) return;

    const clone = tnxDetailsRef.current.cloneNode(true) as HTMLElement;
    clone.style.position = "absolute";
    clone.style.top = "0";
    clone.style.left = "-9999px";
    clone.style.maxHeight = "none";
    clone.style.overflow = "visible";
    clone.style.width = "800px";
    clone.style.padding = "1.5rem";
    clone.style.display = "block";

    document.body.appendChild(clone);
    await exportHTMLToPNG(clone, "transaction-details");
    document.body.removeChild(clone);
  };

  return (
    <div className="flex items-center justify-center px-4 pb-4">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-xl p-0 overflow-hidden"
          closeButton={false}
        >
          <div className="">
            <div ref={tnxDetailsRef}>
              <DialogHeader className="border-b border-[#DFDFDF] p-4">
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <DialogTitle className="text-xl font-semibold">
                      Transaction Details
                    </DialogTitle>
                    <h3 className="text-primary-text text-xl font-medium">
                      Debit Card: {transaction?.data?.organization ?? "-"}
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
                <div className="w-full flex justify-center items-center py-20">
                  <Loader2 className="animate-spin h-6 w-6" />
                </div>
              ) : (
                <div className="w-full px-6 pb-6 pt-6">
                  {error ? (
                    <div className="inline-flex justify-center items-center flex-col gap-4 py-11 mx-auto">
                      <p>Can&apos;t get transaction details.</p>
                      <Button type="button" onClick={refetch}>
                        Try again
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <div className="font-medium text-sm">Session ID</div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.sessionId ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">
                          Organisation ID
                        </div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.organizationId ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">
                          Organisation Name
                        </div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.organizationName ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">
                          Transaction Type
                        </div>
                        <div className="text-sm font-medium">
                          Debit Card Transaction
                        </div>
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
                        <div className="font-medium text-sm">
                          Transaction Ref.
                        </div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.transactionReference}{" "}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">RRN</div>
                        <div className="font-medium text-sm">
                          {transaction?.data?.rrn || "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">STAN</div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.stan ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">
                          Account Number
                        </div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.accountNumber ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">
                          Name/Request Type
                        </div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.requestTypeName ?? "-"}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">Date</div>
                        <div className="text-sm font-medium">
                          {moment(transaction?.data?.date).format(
                            "DD MMM, YYYY"
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">Time</div>
                        <div className="text-sm font-medium">
                          {moment(transaction?.data?.date).format("hh:mm a")}
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div className="font-medium text-sm">Description</div>
                        <div className="text-sm font-medium">
                          {transaction?.data?.description ?? "-"}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
              {(!error || !isLoading) && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    asChild
                    className="h-auto rounded-[15px] bg-primary"
                  >
                    <Button className="">Download</Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent className="max-w-[229px] bg-white rounded-[10px] border border-solid border-[#b1aa9f] p-0">
                    <DropdownMenuItem className="px-3 py-2 focus:bg-transparent hover:bg-gray-100 rounded-[10px] cursor-pointer ">
                      <span className="font-semibold text-sm">Download </span>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator className="mx-3 my-0" />

                    <DropdownMenuItem
                      className="px-3 py-2 focus:bg-transparent hover:bg-gray-100 rounded-[10px] cursor-pointer"
                      onClick={() => handleDownloadPDF()}
                    >
                      <span className="font-medium text-sm">
                        Download as PDF
                      </span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="px-3 py-2 focus:bg-transparent hover:bg-gray-100 rounded-[10px] cursor-pointer"
                      onClick={() => handleDownloadPNG()}
                    >
                      <span className="font-medium text-sm">
                        Download as PNG
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
