"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { SinglePageBreadCrumb } from "@/components/breadcrumb/single-page-breadcrumb";
import { CustomTab } from "@/components/tab/custom-tab";
import { Separator } from "@/components/ui/separator";
import { Dictionary } from "@/types/dictionary";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useState } from "react";
import routesPath from "@/utils/routes";
import Customers from "./_partials/customers";
import Charges from "./_partials/charges";
import Transaction from "./_partials/transaction";
import Files from "./_partials/files";
import DeactivateModal from "@/components/modal/deactivate-modal";
import { PiChartPieDuotone, PiWallet, PiWalletDuotone } from "react-icons/pi";
import { RestrictionModal } from "@/components/modal/restrict-modal";
import CustomerProfile from "./_components/customer-profile";
import Wallet from "./_partials/wallet";
import EditProfile from "./_components/edit-profile";
import { useCustomersById } from "@/hooks/use-customers";
const { ORGANIZATIONS_ROUTE } = routesPath;

const TABS: Dictionary = {
  wallet: "wallet",
  transactions: "transactions",
  files: "files",
};

const SingleCustomerPage = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const ui = searchParams.get("ui");
  const router = useRouter();

  const customerid = params?.customerid;
  const { customer, isLoading, error } = useCustomersById(customerid);

  const [tab, setTab] = useState<string>(ui || TABS.wallet);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [balanceType, setBalanceType] = useState("");
  const [isConfirmRestrictModalOpen, setIsConfirmRestrictModalOpen] =
    useState(false);
  const [isRestrictModalOpen, setIsRestrictModalOpen] =
    useState<boolean>(false);

  const handleRestrictionSelect = (option: string): void => {
    // console.log(`Selected restriction: ${option}`);
    // Handle the selected restriction
  };

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const handleDeactivate = () => {
    // Handle deactivation logic here
  };

  const handleSetBalanceType = (balanceType: string) => {
    setBalanceType(balanceType);
  };

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  const paths = [
    {
      label: "Customer overview",
      href: `/${ORGANIZATIONS_ROUTE}?ui=customers`,
      back: true,
    },
    {
      label: ui,
      href: "",
      isCurrent: true,
    },
  ];

  useEffect(() => {
    if (!ui) {
      router.replace(`?ui=${TABS.wallet}`);
    }
  }, [ui]);

  return (
    <div className="px-10 my-8">
      <DeactivateModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirm={handleDeactivate}
        title="Are you sure you want to close this wallet?"
        description="By confirming this action, this wallet will be deactivated and all transactions incoming and outgoing will be subsequently suspended."
        confirmText="Confirm"
        cancelText="Cancel"
        icon={<PiWallet className="h-6 w-6 text-red-500" />}
        confirmButtonClassName="bg-red-600 hover:bg-red-700"
      />
      <DeactivateModal
        open={isConfirmRestrictModalOpen}
        onOpenChange={setIsConfirmRestrictModalOpen}
        onConfirm={handleDeactivate}
        title="Are you sure you want to restrict this wallet?"
        description="By confirming this action, this wallet will be halted and all transactions incoming will be subsequently suspended."
        confirmText="Confirm"
        cancelText="Cancel"
        icon={<PiWallet className="h-6 w-6 text-red-500" />}
        confirmButtonClassName="bg-red-600 hover:bg-red-700"
      />
      <DeactivateModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirm={handleDeactivate}
        title="Are you sure you want to close this wallet?"
        description="By confirming this action, this wallet will be deactivated and all transactions incoming and outgoing will be subsequently suspended."
        confirmText="Confirm"
        cancelText="Cancel"
        icon={<PiWallet className="h-6 w-6 text-red-500" />}
        confirmButtonClassName="bg-red-600 hover:bg-red-700"
      />
      <RestrictionModal
        open={isRestrictModalOpen}
        onOpenChange={setIsRestrictModalOpen}
        onSelect={handleRestrictionSelect}
        setIsConfirmRestrictModalOpen={setIsConfirmRestrictModalOpen}
      />
      <EditProfile
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        // customerData={customerData}
        // onSave={handleSaveProfile}
      />

      <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />

      <div className="mt-14">
        <SinglePageBreadCrumb
          organizationName={customer?.data?.customerName}
          section="Customer's Details"
          paths={[{ name: customer?.data?.customerName }]}
        />
        <CustomerProfile
          data={customer?.data}
          onEditClick={() => setIsSheetOpen(true)}
        />

        <Separator className="my-8 bg-[#DFDFDF]" />
        <CustomTab
          tabs={[
            {
              id: 1,
              label: "Wallet",
              value: TABS.wallet,
              icon: <PiWalletDuotone size={18} />,
            },
            {
              id: 2,
              label: "Transactions",
              value: TABS.transactions,
              icon: <PiChartPieDuotone size={18} />,
            },
            // {
            //   id: 3,
            //   label: "Files",
            //   value: TABS.files,
            //   icon: <PiFilesDuotone size={18} />,
            // },
          ]}
          className={"w-full grid-cols-2"}
          onTabChange={onTabChange}
          tab={tab}
          onClick={(item: any) => setQuery(item)}
        />
        <div className="mt-7">{ui === TABS.wallet && <Wallet />}</div>
        <div className="mt-7">{ui === TABS.customers && <Customers />}</div>
        <div className="mt-7">{ui === TABS.charges && <Charges />}</div>
        <div className="mt-7">
          {ui === TABS.transactions && <Transaction />}
        </div>
        <div className="mt-7">{ui === TABS.files && <Files />}</div>
      </div>
    </div>
  );
};

export default SingleCustomerPage;
