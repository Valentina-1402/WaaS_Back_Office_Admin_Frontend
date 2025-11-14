"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { SinglePageBreadCrumb } from "@/components/breadcrumb/single-page-breadcrumb";
import { BalanceCard } from "@/components/cards/balance-card";
import { OrganizationDetailsCard } from "@/components/cards/organzation-details-card";
import { CustomTab } from "@/components/tab/custom-tab";
import { Separator } from "@/components/ui/separator";
import { Dictionary } from "@/types/dictionary";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import React, { SetStateAction, useEffect, useState } from "react";
import routesPath from "@/utils/routes";
import Transaction from "./_partials/transaction";
import Files from "./_partials/files";
import { useOrganizationById } from "@/hooks/use-organization";
import { PiChartPieSliceDuotone, PiFilesDuotone } from "react-icons/pi";
import { RestrictionModal } from "@/components/modal/restrict-modal";
import { BankDetailsCard } from "@/components/cards/bank-details-card";
import BalanceDetails from "./_components/balance-details";
import { formatNumber } from "@/utils/helpers";
import { useWalletById } from "@/hooks/use-wallet";
import { OwnerDetailsCard } from "@/components/cards/owner-details-card";
const { WALLETS_ROUTE } = routesPath;

const TABS: Dictionary = {
  transactions: "transactions",
  files: "files",
};

const SingleOrganizationPage = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const ui = searchParams.get("ui");
  const router = useRouter();
  const pathName = usePathname();
  const walletId = params?.walletid ?? "";

  const { wallet, isLoading, error } = useWalletById(walletId);

  const [tab, setTab] = useState<string>(ui || TABS.transactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [balanceType, setBalanceType] = useState("");
  const [isConfirmRestrictModalOpen, setIsConfirmRestrictModalOpen] =
    useState(false);
  const [isRestrictModalOpen, setIsRestrictModalOpen] =
    useState<boolean>(false);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const paths = [
    {
      label: "Wallet overview",
      back: true,
      href: `/${WALLETS_ROUTE}`,
    },
    {
      label: ui,
      href: "",
      isCurrent: true,
    },
  ];

  const handleSetBalanceType = (balanceType: string) => {
    setBalanceType(balanceType);
  };

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  useEffect(() => {
    if (!ui) {
      router.replace(`?ui=${TABS.transactions}`);
    }
  }, [router, ui]);

  return (
    <div className="px-10 my-8">
      <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />

      <div className="mt-14">
        {balanceType === "" && (
          <>
            <SinglePageBreadCrumb
              organizationName={wallet?.data?.name}
              section="Wallet Details"
              paths={[{ name: "Wallet Details", url: "/" }, { name: walletId }]}
            />

            <div className="grid grid-cols-3 gap-x-8 items-stretch justify-between mt-2">
              <BalanceCard
                title={`NGN Balance`}
                amount={formatNumber(wallet?.data?.accountDetails?.balance)}
                incomeToday={formatNumber(
                  wallet?.data?.accountDetails?.todaysIncome
                )}
                // tierLevel={`Tier ${wallet?.data?.accountDetails?.tierLevel}`}
                // detailsText="View Wallet"
                isActionable={false}
                currency={"NGN".toLowerCase()}
              />
              <OwnerDetailsCard
                ownerName={wallet?.data?.ownerDetails?.name}
                userId={wallet?.data?.ownerDetails?.id}
                email={wallet?.data?.ownerDetails?.email}
              />
              <OrganizationDetailsCard
                organizationName={wallet?.data?.organizationDetails?.name}
                organizationId={wallet?.data?.organizationDetails?.id}
                email={wallet?.data?.ownerDetails?.email}
              />
            </div>
          </>
        )}
        {balanceType === "available" && (
          <BalanceDetails
            organizationName={wallet?.data?.name}
            date={wallet?.data?.dateJoined}
            accountNumber={wallet?.data?.accountNumber ?? "--"}
            title="Available Balance"
            amount={`NGN ${formatNumber(wallet?.data?.availableBalance)}`}
            incomeToday={formatNumber(wallet?.data?.incomeToday)}
            type="available"
            setIsModalOpen={setIsModalOpen}
            setBalanceType={setBalanceType}
            setIsRestrictModalOpen={setIsRestrictModalOpen}
          />
        )}
        {balanceType === "overdraft" && (
          <BalanceDetails
            organizationName={wallet?.data?.name}
            date={wallet?.data?.dateJoined}
            accountNumber={wallet?.data?.accountNumber ?? "--"}
            title="Overdraft Balance"
            amount={`NGN ${formatNumber(wallet?.data?.overdraftBalance)}`}
            incomeToday={formatNumber(wallet?.data?.incomeToday)}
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
              label: "Transaction",
              value: TABS.transactions,
              icon: <PiChartPieSliceDuotone size={18} />,
            },
            // {
            //   id: 2,
            //   label: "Files",
            //   value: TABS.files,
            //   icon: <PiFilesDuotone size={18} />,
            // },
          ]}
          className={"w-full grid-cols-1"}
          onTabChange={onTabChange}
          tab={tab}
          onClick={(item: any) => setQuery(item)}
        />
        <div className="mt-7"></div>
        <div className="mt-7">
          {ui === TABS.transactions && <Transaction />}
        </div>
        <div className="mt-7">{ui === TABS.files && <Files />}</div>
      </div>
    </div>
  );
};

export default SingleOrganizationPage;
