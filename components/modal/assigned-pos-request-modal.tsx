"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CustomSelect } from "../custom-inputs/custom-select";
import {
  useUpdatePOSRequestStatus,
  useAssignedPOSDetails,
} from "@/hooks/use-pos";
import { toast } from "sonner";
import moment from "moment";
import { parseApiError } from "@/utils/helpers";

interface POSRequest {
  id: string;
  no: number;
  organisation: {
    name: string;
    id: string;
  };
  assignedDateUtc: string;
  contactName: string;
  contactEmail: string;
  contactNumber: string;
  dateRequested: string;
  status: "Assigned" | "Pending" | "Delivered";
  assignedTerminal?: {
    deviceId: string;
    modelNumber: string;
    serialNumber: string;
    cashierId: string;
    activationDate?: string;
  };
  streetAddress: string;
  assignmentDate?: string;
  shippingDate?: string;
  fulfillmentDate?: string;
  // Additional fields from API
  walletAccountNumber?: string;
  statusCode?: number;
  city?: string;
  state?: string;
}

interface AssignedPOSRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: POSRequest | null;
  onUpdateStatus: (requestId: string, status: string) => void;
  onCancel: () => void;
}

const AssignedPOSRequestModal = ({
  open,
  onOpenChange,
  request,
  onUpdateStatus,
  onCancel,
}: AssignedPOSRequestModalProps) => {
  const [requestStatus, setRequestStatus] = useState(
    request?.status || "Approved"
  );

  const { updateStatus, isLoading } = useUpdatePOSRequestStatus();

  // // Fetch assigned POS details when modal opens
  const { assignedDetails, isLoading: isLoadingDetails } =
    useAssignedPOSDetails(
      request?.status === "Pending" ? "" : request?.walletAccountNumber || ""
    );

  // Update the status when the request changes
  useEffect(() => {
    if (request?.status) {
      setRequestStatus(request.status);
    }
  }, [request?.status]);

  if (!request) return null;

  // Map status display names to API status codes
  const getStatusCode = (statusDisplay: string): number => {
    switch (statusDisplay) {
      case "Approved":
        return 1; // Approved
      case "Assigned":
        return 2; // Assigned
      case "Delivered":
        return 3; // Delivered
      case "Failed Delivery":
        return 4; // Assigned (revert to assigned if delivery fails)
      default:
        return 1; // Default to assigned
    }
  };

  const handleUpdateStatus = async () => {
    if (!request.organisation?.id || !request.walletAccountNumber) {
      toast.error("Missing required information to update status");
      return;
    }

    try {
      const statusCode = getStatusCode(requestStatus);

      await updateStatus({
        organizationId: request.organisation.id,
        status: statusCode,
        accountNumber: request.walletAccountNumber,
      });

      // Call the parent handler to update local state
      onUpdateStatus(request.id, requestStatus);

      // Close the modal
      onOpenChange(false);
    } catch (error) {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0 overflow-hidden border-0">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold text-left">
              POS Terminal Request Details
            </DialogTitle>
          </DialogHeader>

          {/* General Request Information */}
          <div className="grid grid-cols-3 gap-6 mb-8 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-900 rounded-full"></div>
              <div>
                <p className="text-sm text-primary-text">
                  {assignedDetails?.fullName || request.organisation.name}
                </p>
                <p className="text-sm text-gray-600">
                  Org. ID:{" "}
                  {assignedDetails?.organizationId || request.organisation.id}
                </p>
              </div>
            </div>
            <div>
              {/* <p className="text-sm text-primary-text">Request Date</p> */}
              <p className="text-sm text-primary-text">
                Request Date: {request.dateRequested}
              </p>
              <p className="text-sm text-primary-text">
                Assignment Date:{" "}
                {moment(assignedDetails?.assignedDateUtc).format(
                  "DD MMM. YYYY hh:mma"
                )}
              </p>
            </div>

            <div>
              <p className="text-sm text-primary-text">Shipping Date: N/A</p>
              <p className="text-sm text-primary-text">Delivery Date: N/A</p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Assigned POS Terminal */}
            <div className="space-y-4">
              {/* Assigned POS Terminal Card */}
              <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
                <h3 className="font-semibold text-lg text-primary-text mb-4">
                  Assigned POS Terminal
                </h3>
                {isLoadingDetails ? (
                  <div className="flex items-center justify-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                    <span className="ml-2 text-sm text-gray-600">
                      Loading details...
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 justify-between items-center">
                        <p className="text-sm text-[#4E4E4E]">Device ID</p>
                        <p className="font-medium text-sm text-[#4E4E4E]">
                          {assignedDetails?.deviceID || "--"}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 justify-between items-center">
                        <p className="text-sm text-[#4E4E4E]">Cashier ID</p>
                        <p className="font-medium text-sm text-[#4E4E4E]">
                          {assignedDetails?.cashierID || "--"}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 justify-between items-center">
                        <p className="text-sm text-[#4E4E4E]">Account Number</p>
                        <p className="font-medium text-sm text-[#4E4E4E]">
                          {assignedDetails?.accountNumber || "--"}
                        </p>
                      </div>
                      {/* {assignedDetails.status === "Delivered" && (
                      <div>
                        <p className="text-sm text-gray-600">Activation Date</p>
                        <p className="font-medium text-gray-900">
                          {request.assignedTerminal?.activationDate ||
                            "12 March, 2001"}
                        </p>
                      </div>
                    )} */}
                    </div>
                    <div className="space-y-3 mt-5">
                      <div>
                        <Label
                          htmlFor="requestStatus"
                          className="text-sm text-gray-700 mb-1"
                        >
                          Request Status
                        </Label>
                        {request?.status === "Delivered" ? (
                          <div className="mt-1 p-4 border border-[#B1ABA0] rounded-[15px] font-medium text-primary-text">
                            Delivered - Fulfilled
                          </div>
                        ) : (
                          <CustomSelect
                            options={[
                              {
                                label: "Approved",
                                value: "Approved",
                              },
                              { label: "Assigned", value: "Assigned" },
                              { label: "Delivered", value: "Delivered" },
                              {
                                label: "Failed Delivery",
                                value: "Failed Delivery",
                              },
                            ]}
                            value={requestStatus}
                            onValueChange={setRequestStatus}
                            contentClassName="rounded-[10px]"
                            triggerClassName="rounded-[10px] border-[#B1ABA0] h-[40px] text-sm hover:bg-transparent"
                          />
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Assigned by Card */}
              <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
                <h3 className="font-semibold text-lg text-primary-text mb-4">
                  Assigned by
                </h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 justify-between items-center">
                    <p className="text-sm text-gray-600">Operations</p>
                    <p className="font-medium text-gray-900">
                      {assignedDetails?.assignedBy || "--"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Person */}
            <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
              <h3 className="font-semibold text-lg text-primary-text mb-4">
                Contact Person
              </h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">
                    Contact Person's Name
                  </p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {assignedDetails?.fullName || request.contactName}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Email Address</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {assignedDetails?.email || request.contactEmail}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Phone Number</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {assignedDetails?.phone || request.contactNumber}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Address</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {assignedDetails?.address || request.streetAddress}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">City</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {request.city}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">State</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {request.state}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {request.status !== "Delivered" && (
            <div className="flex justify-end gap-4 mt-8">
              <Button
                variant="outline"
                onClick={onCancel}
                className="border-primary text-primary hover:bg-primary/10 px-6 py-2 rounded-[15px] text-sm"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpdateStatus}
                className="bg-primary hover:bg-primary text-white px-6 py-2 rounded-[15px] text-sm"
                disabled={isLoading}
                loading={isLoading}
                loadingText="Updating Status..."
              >
                Update Request Status
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssignedPOSRequestModal;
