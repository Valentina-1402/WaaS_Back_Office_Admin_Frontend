"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import moment from "moment";

interface POSRequest {
  streetAddress: string;
  id: string;
  organisation: {
    name: string;
    id: string;
  };
  dateRequested: string;
  contactName: string;
  contactEmail: string;
  contactNumber: string;
  assignedDateUtc: string;
}

interface AvailablePOSTerminal {
  id: string;
  deviceId: string;
  serialNumber: string;
  modelNumber: string;
  registrationDate: string;
}

interface POSDetailsAssignmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: POSRequest | null;
  selectedTerminal: AvailablePOSTerminal | null;
  onAssignTerminal: (
    terminal: AvailablePOSTerminal,
    deliveryDate: string
  ) => void;
  onSelectDifferent: () => void;
  onBack: () => void;
  isAssigning?: boolean;
}

const POSDetailsAssignmentModal = ({
  open,
  onOpenChange,
  request,
  selectedTerminal,
  onAssignTerminal,
  onSelectDifferent,
  onBack,
  isAssigning = false,
}: POSDetailsAssignmentModalProps) => {
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState<
    Date | undefined
  >(new Date());

  if (!request || !selectedTerminal) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0 overflow-hidden border-0">
        <div className="p-6">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-semibold text-left">
                POS Terminal Request Details
              </DialogTitle>
              <Button
                variant="outline"
                onClick={onBack}
                className="text-gray-600 border-none hover:bg-transparent"
              >
                ← Back
              </Button>
            </div>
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
            {/* Left Column - Selected POS Terminal */}
            <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-200"></div>
              <h3 className="font-semibold text-gray-900 mb-4">
                Selected POS Terminal
              </h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Device ID: </p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {selectedTerminal.deviceId}
                  </p>
                </div>

                {/* <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Model Number</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {selectedTerminal.modelNumber}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Serial Number</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">
                    {selectedTerminal.serialNumber}
                  </p>
                </div> */}
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">Cashier ID</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">09716234</p>
                </div>
                {/* <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Expected Delivery Date
                  </p>
                  <Popover modal={true}>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal border-[#B1ABA0] rounded-[15px] h-[40px] text-sm hover:bg-transparent",
                          !expectedDeliveryDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {expectedDeliveryDate ? (
                          format(expectedDeliveryDate, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 z-[9999]">
                      <CalendarComponent
                        mode="single"
                        selected={expectedDeliveryDate}
                        onSelect={setExpectedDeliveryDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div> */}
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
                {/* <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">City</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">Sokoto</p>
                </div>
                <div className="grid grid-cols-2 gap-4 justify-between items-center">
                  <p className="text-sm text-[#4E4E4E]">State</p>
                  <p className="font-medium text-sm text-[#4E4E4E]">Sokoto</p>
                </div> */}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <Button
              variant="outline"
              onClick={onSelectDifferent}
              className="border-primary text-primary hover:bg-primary/10 px-6 py-2 rounded-[15px] text-sm"
            >
              Select Different POS
            </Button>
            <Button
              onClick={() =>
                onAssignTerminal(
                  selectedTerminal,
                  expectedDeliveryDate
                    ? format(expectedDeliveryDate, "MM/dd/yyyy")
                    : ""
                )
              }
              disabled={isAssigning || !expectedDeliveryDate}
              className="bg-primary hover:bg-primary text-white px-6 py-2 rounded-[15px] text-sm"
            >
              {isAssigning && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isAssigning ? "Assigning..." : "Assign POS Terminal"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default POSDetailsAssignmentModal;
