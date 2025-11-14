"use client";

import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronUp,
  ChevronDown,
  Download,
  Paperclip,
  DownloadCloud,
  DownloadCloudIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BulkRequestData } from "@/types";
import { Separator } from "../ui/separator";

interface CardRequestDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  requestData: BulkRequestData | null;
  onUpdateStatus?: (status: string, message: string) => void;
  isUpdating?: boolean;
  isLoading?: boolean;
}

export function CardRequestDetailsModal({
  open,
  onOpenChange,
  requestData,
  onUpdateStatus,
  isUpdating = false,
  isLoading,
}: CardRequestDetailsModalProps) {
  const [requestStatus, setRequestStatus] = useState<string>(
    requestData?.status || ""
  );
  const [modificationMessage, setModificationMessage] = useState<string>(
    requestData?.comment || ""
  );
  const [expandedAddresses, setExpandedAddresses] = useState<Set<string>>(
    new Set(["1"]) // First address expanded by default
  );

  useEffect(() => {
    if (requestData) {
      setRequestStatus(requestData.status);
      setModificationMessage(requestData.comment);
    }
  }, [requestData]);

  const toggleAddressExpansion = (addressId: string) => {
    const newExpanded = new Set(expandedAddresses);
    if (newExpanded.has(addressId)) {
      newExpanded.delete(addressId);
    } else {
      newExpanded.add(addressId);
    }
    setExpandedAddresses(newExpanded);
  };

  const handleUpdateStatus = () => {
    if (onUpdateStatus) {
      onUpdateStatus(requestStatus, modificationMessage);
    }
  };

  if (!requestData) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0 h-[94vh] overflow-auto border-0">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">
              Card Request Details
            </DialogTitle>
          </DialogHeader>

          {/* Header Section */}
          <div className="flex items-start gap-x-16 mb-8 mt-6">
            {/* Requester Information */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-900 rounded-full"></div>
              <div>
                <p className="text-sm text-primary-text">
                  {requestData.organization}
                </p>
                <p className="text-sm text-primary-text">
                  Org. ID: {requestData.organizationId}
                </p>
              </div>
            </div>

            {/* Request Date */}
            <div>
              <p className="text-sm text-gray-900">
                Request Date: {requestData.dateRequested}
              </p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Request Details */}
            <div>
              <div className="space-y-4 bg-[#FAFAFA] rounded-[10px] border border-[#F0F0F0] p-5">
                <h3 className="font-semibold text-primary-text">
                  Request Details
                </h3>
                <Separator className="bg-[#D9D9D9]" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm text-gray-700">Total</Label>
                      <p className="text-sm text-gray-700">
                        Delivery Locations
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">
                        {requestData.requestAmount.toLocaleString()}
                      </Label>
                      <p className="text-sm font-medium text-gray-700">
                        {requestData.deliveryLocations || 0}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="requestStatus"
                      className="font-medium text-primary-text"
                    >
                      Request Status *
                    </Label>
                    <Select
                      value={requestStatus}
                      onValueChange={setRequestStatus}
                    >
                      <SelectTrigger className="w-full rounded-[15px] border border-[#B1ABA0]">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-[8px] border border-[#B1ABA0]">
                        <SelectItem value="Approved">Approved</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Modification Requested">
                          Modification Requested
                        </SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="modificationMessage"
                      className="font-medium text-primary-text"
                    >
                      Modification message *
                    </Label>
                    <Textarea
                      id="modificationMessage"
                      value={modificationMessage}
                      onChange={(e) => setModificationMessage(e.target.value)}
                      placeholder="Enter modification message..."
                      className="min-h-[100px] rounded-[15px] border border-[#B1ABA0]"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="space-y-4 bg-[#FAFAFA] rounded-[10px] border border-[#F0F0F0] p-5 mt-2">
                  <Label className="text-sm font-medium text-primary-text">
                    Last Updated by
                  </Label>
                  <Separator className="bg-[#D9D9D9]" />
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#4E4E4E]">
                      {requestData.lastUpdatedByUser}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Delivery Addresses */}
            <div className="space-y-4 h-[500px] overflow-y-auto">
              <div className="space-y-4">
                {requestData.deliveryAddresses?.map((address, index) => (
                  <div
                    key={address.id}
                    className="space-y-4 bg-[#FAFAFA] rounded-[10px] border border-[#F0F0F0] p-5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-primary-text">
                        Delivery Address {index + 1}
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleAddressExpansion(address.id)}
                        className="p-1"
                      >
                        {expandedAddresses.has(address.id) ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <Separator className="bg-[#D9D9D9]" />

                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium text-primary-text">
                        Amount
                      </Label>
                      <p className="text-sm font-medium text-primary-text">
                        {address?.cardAmount?.toLocaleString()}
                      </p>
                    </div>

                    {expandedAddresses.has(address.id) && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            Contact Person's Name
                          </Label>
                          <p className="text-sm text-gray-900">
                            {address.contactFullName}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            Phone Number
                          </Label>
                          <p className="text-sm text-gray-900">
                            {address.contactPhoneNo}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            Address
                          </Label>
                          <p className="text-sm text-gray-900">
                            {address.streetAddress}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            City
                          </Label>
                          <p className="text-sm text-gray-900">
                            {address.city}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            State
                          </Label>
                          <p className="text-sm text-gray-900">
                            {address.state}
                          </p>
                        </div>

                        {address.attachment && (
                          <div className="flex items-center justify-between p-3 border border-[#AAAAAA] rounded-[8px]">
                            <div className="flex items-center gap-2">
                              <Paperclip className="h-4 w-4 text-primary" />
                              <div>
                                <p className="text-sm text-gray-700">
                                  {address.attachment.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {address.attachment.size}
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" className="p-1">
                              <DownloadCloudIcon className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-4 mt-8">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-primary text-primary hover:bg-primary/10 px-6 py-2 rounded-[15px] text-sm"
            >
              Close
            </Button>
            <Button
              onClick={handleUpdateStatus}
              disabled={isUpdating || !requestStatus}
              className="bg-primary hover:bg-primary text-white px-6 py-2 rounded-[15px] text-sm"
            >
              {isUpdating ? "Updating..." : "Update Request Status"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
