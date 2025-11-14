"use client";

import { useState, useEffect } from "react";
import { X, Download, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "../ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { IoAttachOutline } from "react-icons/io5";
import { GrAttachment } from "react-icons/gr";

interface DirectorDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  director: any;
  handleVerifyNin: (director: any) => void;
  handleVerifyBvn: (director: any) => void;
  handleVerifyAddress: (director: any) => void;
  isLoading: boolean;
}

export function DirectorDetailsModal({
  isOpen,
  onClose,
  director,
  handleVerifyNin,
  handleVerifyBvn,
  handleVerifyAddress,
  isLoading,
}: DirectorDetailsModalProps) {
  const [verifyNin, setVerifyNin] = useState(false);
  const [verifyBvn, setVerifyBvn] = useState(false);
  const [verifyAddress, setVerifyAddress] = useState(false);
  const [isNinVerified, setIsNinVerified] = useState(
    director?.isDirectorNINVerified || false
  );
  const [isBvnVerified, setIsBvnVerified] = useState(
    director?.isDirectorBVNVerified || false
  );
  const [isAddressVerified, setIsAddressVerified] = useState(
    director?.isDirectorAddressVerified || false
  );

  // Update local state when director props change
  useEffect(() => {
    if (director) {
      setIsNinVerified(director.isDirectorNINVerified || false);
      setIsBvnVerified(director.isDirectorBVNVerified || false);
      setIsAddressVerified(director.isDirectorAddressVerified || false);
    }
  }, [
    director?.isDirectorNINVerified,
    director?.isDirectorBVNVerified,
    director?.isDirectorAddressVerified,
  ]);

  if (!director) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-2xl p-0 overflow-hidden"
        closeButton={false}
      >
        <DialogHeader className="border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-semibold">
              Director Details
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Director Personal Information */}
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="bg-gray-200">
                {director.firstName?.[0]}
                {director.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex items-center justify-between gap-2 w-[80%]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">First Name:</span>
                  <span>{director.firstName || "Matthew"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Last Name:</span>
                  <span>{director.lastName || "Ibrahim"}</span>
                </div>
              </div>
              {/* <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Nationality:</span>
                  <span>{director.nationality || "Nigerian"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Means of ID:</span>
                  <span>International Passport</span>
                </div>
              </div> */}
            </div>
          </div>

          {/* Identification Numbers */}
          <div className="grid gap-6 bg-[#FAFAFA] border border-[#F0F0F0] rounded-[10px] p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* NIN Section */}
              <div className="space-y-3">
                <Label htmlFor="nin" className="text-sm font-medium">
                  National Identification Number (NIN) *
                </Label>
                <div className="flex items-center justify-between border border-[#B1ABA0] rounded-[10px] py-2 px-4">
                  <p className="text-sm font-medium text-primary-text">
                    {director?.nin || "--"}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verify-nin"
                      checked={isNinVerified}
                      disabled={isLoading}
                      className="h-5 w-5 rounded-[6px] border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      onCheckedChange={(checked) =>
                        setVerifyNin(checked as boolean)
                      }
                    />
                    {/* <Label htmlFor="verify-nin" className="text-sm font-medium">
                      Verify NIN
                    </Label> */}
                  </div>
                </div>
                <div className="flex justify-end w-full">
                  <Button
                    onClick={() => handleVerifyNin(director)}
                    className="w-[40%] text-sm bg-primary hover:bg-primary text-white rounded-[10px]"
                    disabled={isLoading || isNinVerified}
                    loading={isLoading}
                  >
                    {isNinVerified ? "NIN Verified" : "Verify NIN"}
                  </Button>
                </div>
              </div>

              {/* BVN Section */}
              <div className="space-y-3">
                <Label
                  htmlFor="bvn"
                  className="text-sm font-medium text-primary-text"
                >
                  Bank Verification Number (BVN) *
                </Label>
                <div className="flex items-center justify-between border border-[#B1ABA0] rounded-[10px] py-2 px-4">
                  <p className="text-sm font-medium text-primary-text">
                    {director?.bvn || "--"}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verify-bvn"
                      checked={isBvnVerified}
                      disabled={isLoading}
                      className="h-5 w-5 rounded-[6px] border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      onCheckedChange={(checked) =>
                        setVerifyBvn(checked as boolean)
                      }
                    />
                    {/* <Label htmlFor="verify-bvn" className="text-sm font-medium">
                      Verify BVN
                    </Label> */}
                  </div>
                </div>
                <div className="flex justify-end w-full">
                  <Button
                    onClick={() => handleVerifyBvn(director)}
                    className="w-[40%] text-sm bg-primary hover:bg-primary text-white rounded-[10px]"
                    disabled={isLoading || isBvnVerified}
                    loading={isLoading}
                  >
                    {isBvnVerified ? "BVN Verified" : "Verify BVN"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Address and Meter Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Address Section */}
              <div className="space-y-3">
                <Label
                  htmlFor="address"
                  className="text-sm font-medium text-primary-text"
                >
                  Address
                </Label>
                <div className="flex items-center justify-between border border-[#B1ABA0] rounded-[10px] py-2 px-4">
                  <p className="text-sm font-medium text-primary-text truncate max-w-[60%]">
                    {director?.address || "--"}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verify-address"
                      checked={isAddressVerified}
                      disabled={isLoading}
                      className="h-5 w-5 rounded-[6px] border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      onCheckedChange={(checked) =>
                        setVerifyAddress(checked as boolean)
                      }
                    />
                  </div>
                </div>
                <div className="flex justify-end w-full">
                  <Button
                    onClick={() => handleVerifyAddress(director)}
                    className="w-[40%] text-sm bg-primary hover:bg-primary text-white rounded-[10px]"
                    disabled={isLoading || isAddressVerified}
                    loading={isLoading}
                  >
                    {isAddressVerified ? "Address Verified" : "Verify Address"}
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-medium">Meter Number</Label>
                <div className="border border-[#B1ABA0] rounded-[10px] py-2 px-4 min-h-[44px] flex items-center">
                  <p className="text-sm font-medium text-primary-text truncate">
                    {director?.meterNumber || "-"}
                  </p>
                </div>
              </div>
            </div>

            {/* <Separator className="bg-[#D9D9D9]" /> */}

            {/* Document Upload Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Means of Identification */}
              {/* <div className="space-y-3">
                <Label className="text-sm font-medium">
                  Means of Identification
                </Label>
                <div className="border border-[#B1ABA0] rounded-[10px] py-2 px-4 min-h-[50px] flex items-center">
                  <div className="flex items-center gap-2">
                    <GrAttachment className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-medium text-sm">
                        Ibrahim_passport.jpg
                      </p>
                      <p className="text-xs text-gray-500">16MB</p>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* COC Certificate */}
              {/* <div className="space-y-3">
                <Label className="text-sm font-medium">COC Certificate</Label>
                <div className="border border-[#B1ABA0] rounded-[10px] py-2 px-4 min-h-[50px] flex items-center">
                  <div className="flex items-center gap-2">
                    <GrAttachment className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-medium text-sm">N/A</p>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="px-8 bg-purple-50 text-primary border-primary hover:bg-transparent rounded-[10px]"
            >
              Cancel
            </Button>
            {/* <Button
              onClick={handleVerifyDirectorDetails}
              className="px-8 bg-primary hover:bg-primary text-white rounded-[10px]"
              disabled={
                isLoading ||
                ((!verifyNin || isNinVerified) && (!verifyBvn || isBvnVerified))
              }
            >
              {isLoading ? "Verifying..." : "Verify Director Details"}
            </Button> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
