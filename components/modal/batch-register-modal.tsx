"use client";

import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { PiPencilSimple } from "react-icons/pi";
import { apiClient } from "@/lib/api-client";
import { GrAttachment } from "react-icons/gr";
import { parseApiError } from "@/utils/helpers";

interface BatchRegisterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const BatchRegisterModal = ({
  open,
  onOpenChange,
  onSuccess,
}: BatchRegisterModalProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check file type
      const validTypes = [".csv", ".xlsx"];
      const fileExtension = file.name
        .toLowerCase()
        .substring(file.name.lastIndexOf("."));

      if (!validTypes.includes(fileExtension)) {
        toast.error("Please select a valid file type (.CSV or .XLSX)");
        return;
      }

      // Check file size (5MB = 5 * 1024 * 1024 bytes)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      toast.error("Please select a file to upload");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      await apiClient.pos.batchRegisterDevices(formData);

      toast.success("POS terminals registered successfully");
      onOpenChange(false);
      setSelectedFile(null);
      onSuccess?.();
    } catch (error) {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadTemplate = () => {
    // Create a link element to download the file from public folder
    const link = document.createElement("a");
    link.href = "/sample_batch_pos.xlsx";
    link.download = "pos-device-template.xlsx";

    // Trigger the download
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);

    toast.success("Template downloaded successfully");
  };

  const handleCancel = () => {
    setSelectedFile(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900 text-center">
              Batch Register
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Upload a .CSV or .xlsx file to register multiple devices at once.
            </p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-gray-700">
                  UPLOAD FILE *
                </Label>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                    />
                  </svg>
                  DOWNLOAD TEMPLATE
                </button>
              </div>
              <div
                className="w-full h-32 border-2 border-dashed border-gray-300 rounded-[15px] bg-white flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
                onClick={handleUploadClick}
              >
                {selectedFile ? (
                  <div className="text-center">
                    <PiPencilSimple className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-900">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="flex items-center gap-2">
                      <GrAttachment className="h-4 w-4 text-primary mx-auto" />
                      <p className="text-sm font-medium text-primary-text">
                        Upload Document
                      </p>
                    </div>
                    <p className="text-xs text-gray-500">XLSX, CSV</p>
                    <p className="text-xs text-gray-500">MAX OF 5MB</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="flex-1 bg-white text-primary hover:bg-gray-50 border-gray-300 rounded-[15px]"
                disabled={isLoading}
              >
                Cancel & close
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary text-white rounded-[15px]"
                disabled={isLoading || !selectedFile}
              >
                {isLoading ? "Registering..." : "Register Devices"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BatchRegisterModal;
