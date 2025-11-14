import { SinglePageBreadCrumb } from "@/components/breadcrumb/single-page-breadcrumb";
import { BalanceCard } from "@/components/cards/balance-card";
import { BankDetailsCard } from "@/components/cards/bank-details-card";
import AddMoneyModal from "@/components/modal/add-money-modal";
import { Button } from "@/components/ui/button";
import { PlusCircle, PlusCircleIcon } from "lucide-react";
import moment from "moment";
import React, { useState } from "react";
import { TbLocationFilled } from "react-icons/tb";

interface BalanceDetailsProp {
  organizationName: string;
  title: string;
  amount: string;
  incomeToday: string;
  type: string;
  date?: string;
  accountNumber?: string;
  onViewDetails?: () => void;
  setIsModalOpen: (item: boolean) => void;
  setIsRestrictModalOpen: (item: boolean) => void;
  setBalanceType: (item: string) => void;
}

const BalanceDetails = ({
  organizationName,
  title,
  amount,
  incomeToday,
  date,
  accountNumber,
  onViewDetails,
  setIsModalOpen,
  setIsRestrictModalOpen,
  setBalanceType,
  type,
}: BalanceDetailsProp) => {
  const [openAddMoney, setOpenAddMoney] = useState(false);
  return (
    <div>
      <AddMoneyModal
        open={openAddMoney}
        onOpenChange={setOpenAddMoney}
        onConfirm={() => null}
        title={type === "available" ? "Add Money" : "Add to Overdraft"}
        confirmText="Next"
        icon={
          type === "available" ? (
            <PlusCircleIcon color="#34B53A" />
          ) : (
            <TbLocationFilled size={20} color="hsl(var(--primary))" />
          )
        }
      />
      <SinglePageBreadCrumb
        organizationName={organizationName}
        section="Organization's Details"
        paths={[
          { name: "Organization's Details", url: "/" },
          {
            name: organizationName,
            url: "/",
            onClick: () => setBalanceType(""),
          },
          {
            name:
              type === "overdraft" ? "Overdraft Balance" : "Available Balance",
          }, // No URL for the current page
        ]}
      />
      <div className="flex justify-between">
        <div className="grid grid-cols-2 gap-x-8 items-stretch justify-between mt-2 w-[70%]">
          <BalanceCard
            title={title}
            amount={amount}
            incomeToday={incomeToday}
            type="available"
            isActionable={false}
            onViewDetails={onViewDetails}
            setIsModalOpen={setIsModalOpen}
            setIsRestrictModalOpen={setIsRestrictModalOpen}
          />

          <BankDetailsCard
            title="Bank Details"
            accountNo={accountNumber}
            bankName={organizationName}
            type="available"
            dateOpened={`Opened: ${moment(date).format("YYYY-MM-DD")}`}
          />
        </div>
        {/* <Button
          className={
            "bg-primary rounded-[15px] py-6 text-white flex items-center"
          }
          onClick={() => setOpenAddMoney(true)}
        >
          {type === "available" ? "Add Money" : "Add to Overdraft"}
          <PlusCircle className="w-4 h-4" />
        </Button> */}
      </div>
    </div>
  );
};

export default BalanceDetails;
