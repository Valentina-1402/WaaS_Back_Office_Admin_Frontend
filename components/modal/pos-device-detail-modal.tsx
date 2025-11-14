"use client";

import { ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { POSDevice, POSDeviceTransaction } from "@/types";
import { usePOSDeviceById, usePOSDeviceTransactions } from "@/hooks/use-pos";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import moment from "moment";
import { formatNumber } from "@/utils/helpers";
import { Skeleton } from "@/components/ui/skeleton";

interface POSDeviceDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deviceId?: string;
}

export default function POSDeviceDetailModal({
  open,
  onOpenChange,
  deviceId,
}: POSDeviceDetailModalProps) {
  const { device, isLoading: isLoadingDevice } = usePOSDeviceById(
    deviceId || ""
  );
  const { transactions, isLoading: isLoadingTransactions } =
    usePOSDeviceTransactions(deviceId || "", { Page: "1", PageSize: "10" });

  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {
    if (open) {
      setActiveTab("details");
    }
  }, [open]);

  if (!deviceId) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            POS Device Details
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">Device Details</TabsTrigger>
              <TabsTrigger value="transactions">
                Transaction History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-4">
              {isLoadingDevice ? (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : device ? (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Device Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Model Number
                          </label>
                          <p className="text-sm font-medium">
                            {device.modelNo}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Serial Number
                          </label>
                          <p className="text-sm font-medium">
                            {device.serialNo}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Status
                          </label>
                          <Badge
                            variant={
                              device.status === "Assigned"
                                ? "default"
                                : "secondary"
                            }
                            className={
                              device.status === "Assigned"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }
                          >
                            {device.status}
                          </Badge>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Registration Date
                          </label>
                          <p className="text-sm font-medium">
                            {moment(device.registrationDate).format(
                              "DD MMM. YYYY hh:mma"
                            )}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {device.status === "Assigned" && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          Assignment Details
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-500">
                              Organization
                            </label>
                            <p className="text-sm font-medium">
                              {device.organization?.name || "---"}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">
                              Organization ID
                            </label>
                            <p className="text-sm font-medium">
                              {device.organizationId || "---"}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">
                              Cashier ID
                            </label>
                            <p className="text-sm font-medium">
                              {device.cashierId || "---"}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">
                              Merchant ID
                            </label>
                            <p className="text-sm font-medium">
                              {device.merchantId || "---"}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-500">
                              Assignment Date
                            </label>
                            <p className="text-sm font-medium">
                              {device.assignmentDateUtc
                                ? moment(device.assignmentDateUtc).format(
                                    "DD MMM. YYYY hh:mma"
                                  )
                                : "---"}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Device not found</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="transactions" className="mt-4">
              {isLoadingTransactions ? (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : transactions && transactions.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">
                      Transaction History
                    </h3>
                    <Badge variant="outline">
                      {transactions.length} transactions
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {transactions.map((transaction: POSDeviceTransaction) => (
                      <Card key={transaction.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">
                                  {transaction.transactionId}
                                </span>
                                <Badge
                                  variant={
                                    transaction.status === "successful"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className={
                                    transaction.status === "successful"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-red-100 text-red-800"
                                  }
                                >
                                  {transaction.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                {transaction.description}
                              </p>
                              <p className="text-xs text-gray-500">
                                {moment(transaction.date).format(
                                  "DD MMM. YYYY hh:mma"
                                )}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-semibold">
                                {transaction.currency}{" "}
                                {formatNumber(transaction.amount)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    No transactions found for this device
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
