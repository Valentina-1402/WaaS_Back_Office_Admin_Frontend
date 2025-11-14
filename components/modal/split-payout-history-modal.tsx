"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SplitPayoutHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  splitPayoutData: {
    dateCreated: string;
    nextPayout: string;
    totalSplitAmount: number;
    splitName: string;
    frequency: string;
    sourceAccount: string;
    totalPayout: number;
    payoutDates: {
      date: string;
      beneficiaries: Array<{
        id: number;
        name: string;
        accountNumber: string;
        bank: string;
        transactionRef: string;
        amount: number;
        date: string;
        status: string;
      }>;
    }[];
  };
}

const SplitPayoutHistoryModal: React.FC<SplitPayoutHistoryModalProps> = ({
  isOpen,
  onClose,
  splitPayoutData,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white p-6 rounded-lg">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Split Payout History
          </DialogTitle>
        </DialogHeader>

        {/* Header with Date Created and Next Payout */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-1">
            <p className="text-sm text-gray-500 mb-1">Date Created:</p>
            <div className="flex items-center">
              <p className="font-medium text-gray-900">
                {splitPayoutData.dateCreated}
              </p>
              <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-600 text-xs rounded-[8px]">
                Active
              </span>
            </div>
          </div>
          <div className="col-span-1">
            <p className="text-sm text-gray-500 mb-1">Next Payout:</p>
            <p className="font-medium text-gray-900">
              {splitPayoutData.nextPayout}
            </p>
          </div>
          <div className="col-span-1 text-right">
            <p className="text-sm text-gray-500 mb-1">Total Split Amount</p>
            <p className="font-semibold text-lg text-gray-900">
              ₦{" "}
              {splitPayoutData.totalSplitAmount.toLocaleString("en-NG", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>

        {/* Split Payout Details */}
        <div className="grid grid-cols-4 gap-6 py-4 border-t border-b border-gray-200">
          <div>
            <p className="text-sm text-gray-500 mb-1">Split Payout Name:</p>
            <p className="font-medium text-gray-900">
              {splitPayoutData.splitName}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Frequency:</p>
            <p className="font-medium text-gray-900">
              {splitPayoutData.frequency}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Source Account:</p>
            <p className="font-medium text-gray-900">
              {splitPayoutData.sourceAccount}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Payout:</p>
            <p className="font-medium text-gray-900">
              ₦ {splitPayoutData.totalPayout.toLocaleString("en-NG")}
            </p>
          </div>
        </div>

        {/* Payout History Tables */}
        {splitPayoutData.payoutDates.map((payoutDate, index) => (
          <div key={index} className="mt-6">
            <p className="font-medium mb-3 text-gray-900">
              Payout Date: {payoutDate.date}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#F9F8FF]">
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      No.
                    </th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      Beneficiary
                    </th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      Transaction ref.
                    </th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      Amount
                    </th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      Date
                    </th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 border-b border-gray-200">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {payoutDate.beneficiaries.map((beneficiary, idx) => (
                    <tr
                      key={beneficiary.id}
                      className="border-b border-gray-200"
                    >
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm font-medium text-gray-900">
                          {beneficiary.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {beneficiary.accountNumber}
                        </div>
                        <div className="text-xs text-gray-500">
                          {beneficiary.bank}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {beneficiary.transactionRef}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        ₦{beneficiary.amount.toLocaleString("en-NG")}
                      </td>
                      <td className="py-3 px-4 text-xs text-gray-900">
                        {beneficiary.date}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded-[8px] text-xs ${
                            beneficiary.status.toLowerCase() === "successful"
                              ? "bg-green-100 text-green-600"
                              : beneficiary.status.toLowerCase() === "failed"
                              ? "bg-red-100 text-red-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {beneficiary.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Close Button */}
        <div className="mt-8 flex justify-end">
          <Button
            onClick={onClose}
            className="bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-[8px] text-sm font-medium"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SplitPayoutHistoryModal;
