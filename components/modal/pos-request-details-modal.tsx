"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import moment from "moment";

interface POSRequest {
  streetAddress: string;
  id: string;
  no: number;
  organisation: {
    name: string;
    id: string;
  };
  contactName: string;
  contactEmail: string;
  contactNumber: string;
  dateRequested: string;
  status: "Assigned" | "Pending" | "Delivered";
  assignedDateUtc: string;
}

interface POSRequestDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: POSRequest | null;
  onAssignPOS: (request: POSRequest) => void;
}

const POSRequestDetailsModal = ({
  open,
  onOpenChange,
  request,
  onAssignPOS,
}: POSRequestDetailsModalProps) => {
  if (!request) return null;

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
                  {request.organisation.name}
                </p>
                <p className="text-sm text-gray-600">
                  Org. ID: {request.organisation.id}
                </p>
              </div>
            </div>
            <div>
              {/* <p className="text-sm text-primary-text">Request Date</p> */}
              <p className="text-sm text-primary-text">
                Request Date: {request.dateRequested}
              </p>
              {/* <p className="text-sm text-primary-text">
                Assignment Date:{" "}
                {moment(request.assignedDateUtc).format("DD MMM. YYYY hh:mma")}
              </p> */}
            </div>

            <div>
              <p className="text-sm text-primary-text">Shipping Date: N/A</p>
              <p className="text-sm text-primary-text">Delivery Date: N/A</p>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column - Assigned POS Terminal */}
            <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
              <h3 className="font-semibold text-lg text-primary-text mb-4">
                Assigned POS Terminal
              </h3>
              {request.status === "Pending" ? (
                <div className="flex justify-center items-center h-full">
                  <Button
                    onClick={() => onAssignPOS(request)}
                    className="bg-primary hover:bg-primary text-white px-8 py-3 rounded-[10px] font-medium text-sm"
                  >
                    Assign POS Terminal
                  </Button>
                </div>
              ) : request.status === "Assigned" ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                  </div>
                  <p className="text-green-600 font-medium">
                    Terminal Assigned
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    POS terminal has been assigned
                  </p>
                </div>
              ) : (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
                  </div>
                  <p className="text-purple-600 font-medium">
                    Terminal Delivered
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    POS terminal has been delivered
                  </p>
                </div>
              )}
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
                    {request.contactName}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Email Address</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {request.contactEmail}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Phone Number</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {request.contactNumber}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Address</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {request.streetAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-primary text-primary hover:bg-primary/10 px-8 py-3 rounded-[10px] font-medium text-sm"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default POSRequestDetailsModal;
