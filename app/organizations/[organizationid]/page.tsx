"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { CustomTab } from "@/components/tab/custom-tab";
import { Separator } from "@/components/ui/separator";
import { Dictionary } from "@/types/dictionary";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useState } from "react";
import Overview from "./_partials/overview";
import routesPath from "@/utils/routes";
import Customers from "./_partials/customers";
import Charges from "./_partials/charges";
import Transaction from "./_partials/transaction";
import Files from "./_partials/files";
import {
  useOrganizationBalances,
  useOrganizationById,
} from "@/hooks/use-organization";
import DeactivateModal from "@/components/modal/deactivate-modal";
import {
  PiChartDonutDuotone,
  PiChartPieSliceDuotone,
  PiCoinVerticalDuotone,
  PiFilesDuotone,
  PiUserListDuotone,
  PiWallet,
  PiWalletDuotone,
} from "react-icons/pi";
import { RestrictionModal } from "@/components/modal/restrict-modal";
import BalanceDetails from "./_components/balance-details";
import { formatNumber } from "@/utils/helpers";
import { useOrganizationWallets } from "@/hooks/use-wallet";
import Wallet from "./_partials/wallets";
import BusinessName from "./_partials/business-name";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";
import OrganizationDashboard from "./_components/organization-dashboard";
import { ProtectedRoute } from "@/components/protected-route";
import { usePermissions } from "@/hooks/use-permissions";
import { useGetLoggedInUser } from "@/hooks/use-auth";
const { ORGANIZATIONS_ROUTE } = routesPath;

const TABS: Dictionary = {
  overview: "overview",
  customers: "customers",
  wallets: "wallets",
  charges: "charges",
  transactions: "transactions",
  files: "files",
  businessName: "businessName",
};

const SingleOrganizationPage = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const ui = searchParams.get("ui");
  const router = useRouter();
  const { hasModulePermission } = usePermissions();
  const { user } = useGetLoggedInUser();

  // Direct permission checking with wildcard support
  const permissionsArray = user?.data?.permissions.split(",");
  const normalizedPermissionsArray = permissionsArray?.map((item: string) =>
    item.toLowerCase()
  );

  // Check for wildcard permission first
  const hasWildcardPermission = normalizedPermissionsArray?.includes("*");

  // Check if user has permission to view organizations
  const viewOrganizationPermission = "Organizations.GetOrganizations.read";
  const canViewOrganizations =
    hasWildcardPermission ||
    normalizedPermissionsArray?.includes(
      viewOrganizationPermission.toLowerCase()
    );

  const organizationid = params?.organizationid;
  const { organization, isLoading, error, refetch } =
    useOrganizationById(organizationid);

  const { organizationWallets, isLoading: isLoadingWallets } =
    useOrganizationWallets({
      organizationId: organizationid,
      // Page: page,
      // Search: search,
    });

  const organizationWalletsData = organizationWallets?.data?.orgWallets || [];
  const {
    organizationBalances,
    isLoading: isLoadingBalances,
    error: errorBalances,
  } = useOrganizationBalances({ organizationId: organizationid });

  const [tab, setTab] = useState<string>(ui || TABS.overview);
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

  const paths = [
    {
      label: "Organization overview",
      // href: router.back(),
      back: true,
      href: `/${ORGANIZATIONS_ROUTE}`,
    },
    {
      label: ui,
      href: "",
      isCurrent: true,
    },
  ];

  const handleDeactivate = () => {
    // Handle deactivation logic here
    // console.log("wallet close");
  };

  const handleSetBalanceType = (balanceType: string) => {
    setBalanceType(balanceType);
  };

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  useEffect(() => {
    if (!ui) {
      router.replace(`?ui=${TABS.overview}`);
    }
  }, [router, ui]);

  // If user doesn't have permission to view organizations, show access denied message
  if (!canViewOrganizations) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Access Denied
          </h3>
          <p className="text-gray-600">
            You don't have permission to view organizations.
          </p>
        </div>
      </div>
    );
  }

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

      <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />

      <div className="mt-14">
        {balanceType === "" && (
          <OrganizationDashboard
            organization={organization}
            organizationWallets={organizationWalletsData}
            isLoadingWallets={isLoadingWallets}
            organizationBalances={organizationBalances}
            isLoading={isLoading}
          />
        )}
        {balanceType === "available" && (
          <BalanceDetails
            organizationName={organization?.data?.name}
            date={organization?.data?.dateJoined}
            accountNumber={organization?.data?.accountNumber ?? "--"}
            title="Available Balance"
            amount={`NGN ${formatNumber(organization?.data?.availableBalance)}`}
            incomeToday={formatNumber(organization?.data?.incomeToday)}
            type="available"
            setIsModalOpen={setIsModalOpen}
            setBalanceType={setBalanceType}
            setIsRestrictModalOpen={setIsRestrictModalOpen}
          />
        )}
        {balanceType === "overdraft" && (
          <BalanceDetails
            organizationName={organization?.data?.name}
            date={organization?.data?.dateJoined}
            accountNumber={organization?.data?.accountNumber ?? "--"}
            title="Overdraft Balance"
            amount={`NGN ${formatNumber(organization?.data?.overdraftBalance)}`}
            incomeToday={formatNumber(organization?.data?.incomeToday)}
            type="overdraft"
            setBalanceType={setBalanceType}
            setIsModalOpen={setIsModalOpen}
            setIsRestrictModalOpen={setIsRestrictModalOpen}
          />
        )}
        <Separator className="my-8 bg-[#DFDFDF]" />
        <CustomTab
          tabs={[
            {
              id: 1,
              label: "Overview",
              value: TABS.overview,
              icon: <PiChartDonutDuotone size={18} />,
            },
            {
              id: 2,
              label: "Customers",
              value: TABS.customers,
              icon: <PiUserListDuotone size={18} />,
            },
            {
              id: 3,
              label: "Wallets",
              value: TABS.wallets,
              icon: <PiWalletDuotone size={18} />,
            },
            {
              id: 4,
              label: "Charges",
              value: TABS.charges,
              icon: <PiCoinVerticalDuotone size={18} />,
            },
            {
              id: 5,
              label: "Transaction",
              value: TABS.transactions,
              icon: <PiChartPieSliceDuotone size={18} />,
            },
            {
              id: 6,
              label: "Files",
              value: TABS.files,
              icon: <PiFilesDuotone size={18} />,
            },
            {
              id: 7,
              label: "Approve Name",
              value: TABS.businessName,
              icon: <PiFilesDuotone size={18} />,
            },
          ]}
          className={"w-full grid-cols-7"}
          itemClassName="px-4"
          onTabChange={onTabChange}
          tab={tab}
          onClick={(item: any) => setQuery(item)}
        />
        <div className="mt-7">
          {ui === TABS.overview && (
            <Overview
              organizationData={organization?.data}
              isLoading={isLoading}
            />
          )}
        </div>
        <div className="mt-7">
          {ui === TABS.customers && (
            <Customers
              organizationData={organization?.data}
              isLoading={isLoading}
            />
          )}
        </div>
        <div className="mt-7">{ui === TABS.wallets && <Wallet />}</div>
        <div className="mt-7">{ui === TABS.charges && <Charges />}</div>
        <div className="mt-7">
          {ui === TABS.transactions && <Transaction />}
        </div>
        <div className="mt-7">
          {ui === TABS.files && <Files organizationDetails={organization} />}
        </div>
        <div className="mt-7">
          {ui === TABS.businessName && (
            <BusinessName
              organizationDetails={organization}
              refetchOrganization={refetch}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleOrganizationPage;
