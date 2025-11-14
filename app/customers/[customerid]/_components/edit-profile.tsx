"use client";

import type React from "react";

import { useState, useRef, type ChangeEvent, type DragEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, X, Upload, ChevronDown, FileText, Check } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

import type { CustomerData, WalletData, FileData } from "@/types";
import { toast } from "@/hooks/use-toast";
import avatar from "@/app/assets/avatar.svg";
import { Separator } from "@/components/ui/separator";
import { PiFolderPlus, PiPaperclip, PiWalletDuotone } from "react-icons/pi";
import IconDropdown from "@/components/dropdown/icon-dropdown";
import CustomFileUpload from "@/components/file-upload/custom-file-upload";
import { formatFileSize, simulateFileUpload } from "@/utils/helpers";

interface ProfileFieldProps {
  label: string;
  value: string | React.ReactNode;
  suffix?: React.ReactNode;
}

interface EditProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
  customerData?: CustomerData;
  onSave?: (data: CustomerData) => void;
}

export default function EditProfile({
  isOpen,
  onClose,
  customerData,
  onSave = () => null,
}: EditProfileSheetProps) {
  // Initialize form state with customer data
  const [formData, setFormData] = useState<Omit<CustomerData, "wallets">>({
    name: customerData?.name || "Olayemi Ayotunde",
    email: customerData?.email || "merchant@mail.com",
    phone: customerData?.phone || "+234 812 7195 827",
    bvn: customerData?.bvn || "1234587915",
    website: customerData?.website || "merchantshop.com",
  });

  // Wallet state
  const [wallets, setWallets] = useState<WalletData[]>(
    customerData?.wallets || [
      { currency: "USD", tier: "Tier 2", suspended: false },
      { currency: "NGN", tier: "Tier 1", suspended: false },
    ]
  );

  // File upload state
  const [files, setFiles] = useState<FileData[]>([]);

  // Copy state
  const [copied, setCopied] = useState<boolean>(false);

  // Handle form input changes
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle wallet tier change
  const handleTierChange = (index: number, tier: string) => {
    const updatedWallets = [...wallets];
    updatedWallets[index].tier = tier;
    setWallets(updatedWallets);
  };

  // Handle wallet suspension toggle
  const handleSuspendToggle = (index: number) => {
    const updatedWallets = [...wallets];
    updatedWallets[index].suspended = !updatedWallets[index].suspended;
    setWallets(updatedWallets);
  };

  // Copy User ID to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText("CUS723WAL64");
    setCopied(true);

    toast({
      title: "Copied to clipboard",
      description: "User ID has been copied to clipboard",
    });

    setTimeout(() => setCopied(false), 2000);
  };

  // Handle file upload
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length === 0) return;

    const newFiles: FileData[] = selectedFiles.map((file, index) => {
      const id = `new-file-${Date.now()}-${index}`;
      return {
        id,
        file,
        name: file.name,
        size: formatFileSize(file.size),
        progress: 0,
        error: false,
        uploaded: false,
      };
    });

    setFiles((prev) => [...prev, ...newFiles]);

    // Simulate upload progress for each file
    newFiles.forEach((fileObj) => {
      simulateFileUpload(fileObj.id, setFiles);
    });
  };

  // Handle save
  const handleSave = () => {
    // Validate form data
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Prepare data to save
    const dataToSave: CustomerData = {
      ...formData,
      wallets,
    };

    // Call the onSave callback with the data
    onSave(dataToSave);

    // Show success toast
    toast({
      title: "Changes saved",
      description: "Your changes have been saved successfully",
    });

    // Close the modal
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-md p-0 md:max-w-xl overflow-y-auto">
        <SheetHeader className="px-9 py-4 border-b border-[#DFDFDF]">
          <SheetTitle className="text-primary font-medium text-xl text-left">
            Edit profile
          </SheetTitle>
          {/* <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button> */}
        </SheetHeader>

        {/* Content */}
        <div className="px-9 py-6 overflow-y-auto">
          {/* Profile Section */}
          <div className="mb-8">
            <div className="flex justify-start gap-x-5 items-center mb-4">
              <div className="rounded-lg overflow-hidden w-16 h-16">
                <Image
                  src={avatar}
                  width={64}
                  height={64}
                  alt="Customer avatar"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-primary-text">Wallet</p>
                <p className="text-sm text-primary-text font-medium">
                  CUS723WAL64
                  <span>
                    <button onClick={copyToClipboard}>
                      {copied ? (
                        <Check className="w-3 h-3 text-green-500" />
                      ) : (
                        <Copy className="w-3 h-3 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-12">
              <div className="mt-4 grid grid-cols-2 gap-x-7 gap-y-5">
                <Input
                  // {...register("merchantName")}
                  name="merchantName"
                  label="Merchant Name"
                  autoComplete={`off`}
                  // error={errors.merchantName?.message}
                  labelClass="text-primary-text font-medium"
                  className="rounded-[15px] h-12 border-[1px] border-border-two"
                />

                <div className="relative">
                  <Input
                    // {...register("email")}
                    autoComplete={`off`}
                    label="Email"
                    // error={errors.email?.message}
                    labelClass="text-primary-text font-medium"
                    className="rounded-[15px] h-12 border-[1px] border-border-two"
                  />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-7 gap-y-5">
                <Input
                  // {...register("phone")}
                  label="Phone"
                  autoComplete={`off`}
                  // error={errors.phone?.message}
                  labelClass="text-primary-text font-medium"
                  className="rounded-[15px] h-12 border-[1px] border-border-two"
                />

                <div className="relative">
                  <Input
                    // {...register("bvn")}
                    autoComplete={`off`}
                    label="Bank Verification Number (BVN)"
                    // error={errors.bvn?.message}
                    labelClass="text-primary-text font-medium"
                    className="rounded-[15px] h-12 border-[1px] border-border-two"
                  />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-7 gap-y-5">
                <Input
                  // {...register("website")}
                  label="Website"
                  autoComplete={`off`}
                  // error={errors.website?.message}
                  labelClass="text-primary-text font-medium"
                  className="rounded-[15px] h-12 border-[1px] border-border-two"
                />
              </div>
            </div>
          </div>
          <Separator className="bg-gray-200" />
          {/* Wallets Section */}
          <div className="mb-8 mt-6">
            <div className="flex items-center gap-x-2 mb-3">
              <PiWalletDuotone size={22} color="hsl(var(--primary))" />
              <h3 className="text-base">Wallets</h3>
            </div>

            <div className="space-y-4">
              {wallets.map((wallet, index) => (
                <div key={index}>
                  <div className="text-sm mb-2">{wallet.currency} Wallet</div>
                  <div className="flex items-center gap-2 justify-between">
                    <IconDropdown
                      currency={wallet.currency}
                      tier={wallet.tier}
                      onCurrencyChange={(currency) => {
                        const updatedWallets = [...wallets];
                        updatedWallets[index].currency = currency;
                        setWallets(updatedWallets);
                      }}
                      onTierChange={(tier) => handleTierChange(index, tier)}
                    />

                    <Button
                      variant={"outline"}
                      className="text-xs h-9 rounded-[15px] border-[#FF3A29] hover:bg-transparent"
                      onClick={() => handleSuspendToggle(index)}
                    >
                      {wallet.suspended ? "unsuspend" : "suspend"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upload Documents Section */}
          <CustomFileUpload
            handleFileUpload={handleFileUpload}
            files={files}
            setFiles={setFiles}
          />
        </div>

        {/* Footer */}
        <SheetFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2 mt-6">
          <Button
            variant="outline"
            className="rounded-[15px] border-primary text-primary"
            onClick={onClose}
          >
            Cancel & close
          </Button>
          <Button className="rounded-[15px] bg-primary" onClick={handleSave}>
            Save edits
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
