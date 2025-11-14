import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Check, Paperclip, Upload } from "lucide-react";

interface CustomerDetailsModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  setOpenReject?: (open: boolean) => void;
  setOpenApprove?: (open: boolean) => void;
}

export default function CustomerDetailsModal({
  open,
  onOpenChange,
  setOpenReject,
  setOpenApprove,
}: CustomerDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-8">
        <DialogHeader className="">
          <DialogTitle className="text-2xl font-semibold text-left">
            Customer Details
          </DialogTitle>
        </DialogHeader>

        <Separator className="bg-[#D9D9D9] w-full" />

        <div className="space-y-5">
          {/* Customer Profile Section */}
          <div className="flex items-start gap-6">
            <div className="flex gap-x-2 items-center">
              <div className="w-20 h-20 rounded-2xl bg-pink-100 flex items-center justify-center overflow-hidden">
                <Avatar className="w-16 h-16">
                  <AvatarImage
                    src="/placeholder.svg?height=64&width=64"
                    alt="Customer avatar"
                  />
                  <AvatarFallback className="bg-transparent text-lg font-semibold">
                    MJ
                  </AvatarFallback>
                </Avatar>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-primary-text mb-1">
                  Mustapha Jones Bridges
                </h3>
                <p className="text-gray-600 mb-3 text-xs font-medium">
                  mjonesbridges123@gmail.com
                </p>
              </div>
            </div>

            <div className="flex-1 mt-[16px]">
              <div className="flex items-start justify-between mb-4">
                <div className="grid gap-x-6">
                  <div className="flex items-center">
                    <span className="text-gray-500 text-sm block mr-2">
                      Phone Number:
                    </span>
                    <p className="font-medium text-primary-text text-xs">
                      +234 812 7195 827
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 text-sm block mr-2">
                      Date of Birth:
                    </span>
                    <p className="font-medium text-primary-text text-xs">
                      12 March, 2001
                    </p>
                  </div>
                </div>
                <Badge className="bg-[#FFF1D1] text-[#DB880C] hover:bg-orange-100 px-3 py-1 font-medium">
                  KYC Pending
                </Badge>
              </div>
            </div>
          </div>

          {/* KYC Status Section */}
          <div className="space-y-3 border border-[#F0F0F0] bg-[#FAFAFA] rounded-[10px] p-5">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-primary-text">
                KYC Status
              </h4>
              <Badge className="bg-purple-100 text-primary-text hover:bg-purple-100 px-2 rounded-[4px] py-1 font-medium">
                Tier 2
              </Badge>
            </div>

            {/* Verification Items */}
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    National Identification Number (NIN)
                    <span className="text-sm text-gray-500">****7323</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Bank Verification Number (BVN)
                    <span className="text-sm text-gray-500">****7323</span>
                  </p>
                </div>
              </div>
            </div>

            <Separator className="bg-[#D9D9D9] w-full" />

            <div className="grid grid-cols-2 gap-x-10">
              {/* Address Section */}

              <div className="flex items-start gap-3 pt-4">
                <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5"></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <p className="text-xs font-medium text-gray-900">Address</p>
                    <p className="text-xs font-medium text-gray-900">
                      4 Dream Drive Street
                    </p>
                  </div>
                  <div className="flex items-start justify-between mb-4 text-xs">
                    <span className="text-gray-500 block">City</span>
                    <p className="font-medium text-gray-900">Sokoto</p>
                  </div>
                  <div className="flex items-start justify-between mb-4 text-xs">
                    <span className="text-gray-500 block">State</span>
                    <p className="font-medium text-gray-900">Sokoto</p>
                  </div>
                  <div className="flex items-start justify-between mb-4 text-xs">
                    <span className="text-gray-500 block">Meter Number</span>
                    <p className="font-medium text-gray-900">A7634923</p>
                  </div>
                  <div className="flex items-start justify-between mb-4 gap-x-2 text-xs">
                    <span className="text-gray-500 block ">Description</span>
                    <p className="font-medium text-gray-900">
                      Tall white building with green roofing
                    </p>
                  </div>
                </div>
              </div>

              {/* Document Upload Sections */}
              <div className="grid gap-6 pt-4">
                <div>
                  <p className="text-xs font-medium text-[#4E4E4E] mb-3">
                    Proof of Address
                  </p>
                  <div className="flex items-center justify-between p-4 border border-[#AAAAAA] rounded-[8px] bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <Paperclip className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Sokoto PHCN Bill.jpg
                        </p>
                        <p className="text-xs text-gray-500">16MB</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Upload className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900 mb-3">
                    ID Card
                  </p>
                  <div className="flex items-center justify-between p-4 border border-[#AAAAAA] rounded-[8px] bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <Paperclip className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Sokoto PHCN Bill.jpg
                        </p>
                        <p className="text-xs text-gray-500">16MB</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Upload className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Separator className="bg-[#D9D9D9] w-full space-y-0" />
          {/* Action Buttons */}
          <div className="flex gap-4 pt-0 justify-end">
            <Button
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-white bg-white font-medium rounded-[8px]"
              onClick={setOpenReject}
            >
              Reject KYC Request
            </Button>
            <Button
              className="bg-primary text-white font-medium rounded-[8px]"
              onClick={setOpenApprove}
            >
              Approve Tier 3 Level Upgrade
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
