import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { OrganizationCardData } from "@/types";

interface CardDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cardData?: OrganizationCardData | null;
}

export function CardDetailsModal({
  open,
  onOpenChange,
  cardData,
}: CardDetailsModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Blocked":
        return "bg-red-100 text-red-800";
      case "Expired":
        return "bg-gray-100 text-gray-800";
      case "Suspended":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Card Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Card PAN */}
          <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
            <Label
              htmlFor="cardPAN"
              className="text-sm font-medium text-primary-text"
            >
              Card PAN
            </Label>
            <p className="text-lg font-medium text-[#8C8C8C] font-mono">
              {cardData?.cardPAN || ""}
            </p>
          </div>

          {/* Card Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Card Information</h3>

            {/* Account Number */}
            <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="accountNumber"
                className="text-sm font-medium text-primary-text"
              >
                Account Number
              </Label>
              <p className="text-lg font-medium text-[#8C8C8C] font-mono">
                {cardData?.accountNumber || ""}
              </p>
            </div>

            {/* Full Name */}
            <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-primary-text"
              >
                Full Name
              </Label>
              <p className="text-lg font-medium text-[#8C8C8C]">
                {cardData?.fullName || ""}
              </p>
            </div>

            {/* Card Type */}
            <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="cardType"
                className="text-sm font-medium text-primary-text"
              >
                Card Type
              </Label>
              <p className="text-lg font-medium text-[#8C8C8C]">
                {cardData?.cardType || ""}
              </p>
            </div>

            {/* Issue Date */}
            <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="issueDate"
                className="text-sm font-medium text-primary-text"
              >
                Issue Date
              </Label>
              <p className="text-lg font-medium text-[#8C8C8C]">
                {cardData?.issueDate || ""}
              </p>
            </div>

            {/* Expiry Date */}
            {/* <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="expiryDate"
                className="text-sm font-medium text-primary-text"
              >
                Expiry Date
              </Label>
              <p className="text-lg font-medium text-[#8C8C8C]">
                {cardData?.expiryDate || ""}
              </p>
            </div> */}

            {/* Status */}
            <div className="bg-[#F5F5F5] border-red-200 rounded-[10px] p-[10px]">
              <Label
                htmlFor="status"
                className="text-sm font-medium text-primary-text"
              >
                Status
              </Label>
              <div className="mt-1">
                <Badge className={getStatusColor(cardData?.status || "")}>
                  {cardData?.status || ""}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
