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
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import { parseApiError } from "@/utils/helpers";

interface RegisterPOSModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const RegisterPOSModal = ({
  open,
  onOpenChange,
  onSuccess,
}: RegisterPOSModalProps) => {
  const [formData, setFormData] = useState({
    deviceID: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.deviceID) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.pos.registerDevice(formData);

      toast.success("POS terminal registered successfully");
      onOpenChange(false);
      setFormData({ deviceID: "" });
      onSuccess?.();
    } catch (error) {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ deviceID: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Register POS Terminal
            </DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Please fill out the form below to register a POS terminal.
            </p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="deviceID"
                className="text-sm font-medium text-gray-700"
              >
                Name/Device ID *
              </Label>
              <Input
                id="deviceID"
                type="text"
                value={formData.deviceID}
                onChange={(e) => handleInputChange("deviceID", e.target.value)}
                className="w-full rounded-[15px] border-gray-300"
                placeholder="Enter device name or ID"
                required
              />
            </div>
            {/* <div className="flex gap-3">
              <div className="space-y-2">
                <Label
                  htmlFor="modelNumber"
                  className="text-sm font-medium text-gray-700"
                >
                  Model Number *
                </Label>
                <Input
                  id="modelNumber"
                  type="text"
                  value={formData.modelNumber}
                  onChange={(e) =>
                    handleInputChange("modelNumber", e.target.value)
                  }
                  className="w-full rounded-[15px] border-gray-300"
                  placeholder="Enter model number"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="serialNumber"
                  className="text-sm font-medium text-gray-700"
                >
                  Serial Number *
                </Label>
                <Input
                  id="serialNumber"
                  type="text"
                  value={formData.serialNumber}
                  onChange={(e) =>
                    handleInputChange("serialNumber", e.target.value)
                  }
                  className="w-full rounded-[15px] border-gray-300"
                  placeholder="Enter serial number"
                  required
                />
              </div>
            </div> */}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="flex-1 bg-white text-primary hover:bg-gray-50 border-gray-300 rounded-[15px]"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary text-white rounded-[15px]"
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RegisterPOSModal;
