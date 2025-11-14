"use client";

import { X, Check, BarChart2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PiChartLineDuotone, PiXCircleDuotone } from "react-icons/pi";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";
import { useCustomersById } from "@/hooks/use-customers";
import { Separator } from "../ui/separator";
import { CustomerAccountCard } from "../cards/customer-account-card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { useCustomerWallets } from "@/hooks/use-wallet";
import { Key } from "react";
import { WalletCard } from "../cards/wallet-card";

interface CustomerDetailModalProps {
  setOpen: (item: boolean) => void;
  open: boolean;
  customerId?: string | undefined;
}

interface CustomerWalletsProps {
  id: string;
  walletName: string;
  incomeToday: string | number | undefined;
  balance: string | number;
  tierLevel: string | number;
}

export default function CustomerDetailModal({
  setOpen,
  open,
  customerId,
}: CustomerDetailModalProps) {
  const { customer, isLoading, error } = useCustomersById(customerId);
  const {
    customerWallets,
    isLoading: isLoadingCustomerWallets,
    error: errorCustomerWallets,
  } = useCustomerWallets({ customerId });

  const customerDetails = {
    firstName: customer?.data?.customerName.split(" ")[0],
    lastName: customer?.data?.customerName.split(" ")[1],
    userId: customer?.data?.userId,
    email: customer?.data?.email,
    phone: customer?.data?.phone,
    address: customer?.data?.address,
    dob: customer?.data?.dob,
    occupation: customer?.data?.occupation,
    status: customer?.data?.status,
    dateJoined: customer?.data?.dateJoined,
  };

  return (
    <div className="flex items-center justify-center px-4 pb-4">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-[500px] sm:max-w-3xl p-0 overflow-hidden"
          closeButton={false}
        >
          <div className="">
            <DialogHeader className="border-b border-[#DFDFDF] p-4 pt-8">
              <div className="flex items-center">
                <div className="">
                  <DialogTitle className="text-xl font-semibold">
                    Customer Details
                  </DialogTitle>
                </div>
                {/* <Button
                  variant="ghost"
                  size="icon"
                  className="hover:border-transparent hover:bg-transparent"
                  onClick={() => setOpen(false)}
                >
                  <PiXCircleDuotone size={22} />
                </Button> */}
              </div>
            </DialogHeader>

            <div className="flex flex-col md:flex-row justify-between gap-x-5 px-6 pb-6 pt-6">
              <div className="space-y-4 w-full">
                <div className="flex items-center gap-x-4">
                  <Avatar className="w-14 h-14">
                    <AvatarImage />
                    <AvatarFallback className="bg-gray-500 text-white">
                      {`${customerDetails?.firstName?.[0]}`}{" "}
                      {`${customerDetails.lastName?.[0]}`}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    {/* <p className="mb-2">
                      Joined: <span>{customerDetails?.dateJoined}</span>
                    </p> */}
                    {/* <Badge
                      variant="secondary"
                      className="bg-status-bg-active text-status-text-active"
                    >
                      Active
                    </Badge> */}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">First Name</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.firstName ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Last Name</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.lastName ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">User ID</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.userId ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm pr-5">Email Address</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.email ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Phone Number</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.phone ?? "-"}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="text-sm font-medium">Address</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.address}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Date of Birth</div>
                  <div className="text-sm font-medium">
                    {moment(customerDetails?.dob).format("DD MMM, YYYY")}
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="font-medium text-sm">Occupation</div>
                  <div className="text-sm font-medium">
                    {customerDetails?.dob}
                  </div>
                </div>
              </div>
              <Separator
                orientation="vertical"
                className="h-[350px] bg-[#DFDFDF] hidden md:block"
              />
              <div className="overflow-y-scroll h-[400px] w-full mt-4 md:mt-0">
                <div className="grid gap-y-2">
                  {customerWallets?.data?.map((item: CustomerWalletsProps) => (
                    <WalletCard
                      key={item?.id}
                      walletName={item?.walletName}
                      tierLevel={item?.tierLevel}
                      balance={item?.balance}
                      creditToday={item?.incomeToday}
                      walletId={item?.id}
                      link={`/organizations/customer-wallets/${item?.id}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
