"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import DashboardBanner from "@/components/dashboard-banner";
import {
  useCloseWallet,
  useOpenWallet,
  useRestrictWallet,
  useUnrestrictWallet,
  useWallets,
} from "@/hooks/use-wallet";
import { useCorporateWallets } from "@/hooks/use-corporate-wallets";
import { AllWalletTable } from "@/components/tables/wallet-table/all-wallet-table";
import { CorporateWalletsTable } from "@/components/tables/wallet-table/corporate-wallets-table";
import { getWalletColumns } from "@/components/tables/wallet-table/wallet-table-column";
import { mockCorporateWalletsAPI } from "@/lib/mock-data/corporate-wallets";
import { formatNumber } from "@/utils/helpers";
import DeactivateModal from "@/components/modal/deactivate-modal";
import { PiWallet, PiWalletDuotone } from "react-icons/pi";
import { RestrictionModal } from "@/components/modal/restrict-modal";
import RouteGuard from "@/components/route-guard";
import { CustomTab } from "@/components/tab/custom-tab";

const { WALLETS_ROUTE } = routesPath;
const TABS: Dictionary = {
  all: "all",
  usd: "usd",
  ngn: "ngn",
};

const WALLET_TYPES: Dictionary = {
  individual: "individual",
  corporate: "corporate",
};

interface MapWalletsDataProps {
  id: string;
  walletName: string;
  accountNumber: string;
  balance: number;
  customerName: string;
  isRestricted: boolean;
  isOpen: boolean;
  ledgerBalance: number;
  organizationName: string;
  overDraft: number;
  walletGroup: string;
  walletTier: string;
  dateCreated: string;
}

const Wallets = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const router = useRouter();

  const currency = searchParams.get("currency");
  const status = searchParams.get("status");

  //  const formattedOrganizationSummaryData = useMemo(
  //     () => [
  //       {
  //         label: "Total Organizations",
  //         value: summary?.data?.totalOrganizations,
  //         color: "text-purple-500",
  //         bg: "bg-[#FFF7E5]",
  //         iconColor: "#725AC1",
  //       },
  //       {
  //         label: "Active Organizations",
  //         value: summary?.data?.activeOrganizations,
  //         color: "text-green-500",
  //         bg: "bg-[#EBF8EB]",
  //         iconColor: "#34B53A",
  //       },
  //       {
  //         label: "Inactive Organizations",
  //         value: summary?.data?.inactiveOrganizations,
  //         color: "text-gray-500",
  //         bg: "bg-[#EDEEF1]",
  //         iconColor: "#47536C",
  //       },
  //       {
  //         label: "New Organizations",
  //         value: summary?.data?.newOrganizations,
  //         color: "text-yellow-500",
  //         bg: "bg-[#FFF7E5]",
  //         iconColor: "#FF9900",
  //       },
  //     ],
  //     [summary]
  //   );

  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [isRestrictModalOpen, setIsRestrictModalOpen] = useState(false);
  const [isUnrestrictModalOpen, setIsUnrestrictModalOpen] = useState(false);
  const [isOpenModalOpen, setIsOpenModalOpen] = useState(false);
  const [isConfirmRestrictModalOpen, setIsConfirmRestrictModalOpen] =
    useState(false);
  const [tab, setTab] = useState<string>(currency || TABS.all);
  const [walletType, setWalletType] = useState<string>(WALLET_TYPES.individual);

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");
  const [walletId, setWalletId] = useState<string>("");
  const [restrictionType, setRestrictionType] = useState<any>();

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;

  // Get wallets API call
  const { wallets, isLoading, error } = useWallets({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    status: status,
  });

  // Get corporate wallets API call
  const { data: corporateWallets, isLoading: isCorporateLoading } =
    useCorporateWallets({
      search: search || "",
      status: status || "",
      currency: tab === TABS.all ? "" : tab,
      startDate: startDate || "",
      endDate: endDate || "",
      page: page || "1",
      pageSize: pageSize || "10",
    });
  // Close wallet API call
  const {
    closeWallet,
    isLoading: isLoadingCloseWallet,
    isSuccess: isCloseSuccess,
  } = useCloseWallet();
  // Restrict wallet API call
  const { restrictWallet, isRestrictIngWallet, isRestrictSuccess } =
    useRestrictWallet(walletId, {
      restrictWalletId: restrictionType?.id,
    });

  const {
    unrestrictWallet,
    isLoading: isLoadingisUnrestrict,
    isSuccess: isUnrestrictSuccess,
  } = useUnrestrictWallet();

  const {
    openWallet,
    isLoading: isLoadingisOpen,
    isSuccess: isOpenSuccess,
  } = useOpenWallet();

  const [searchValue, setSearchValue] = useState(search);
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      if (walletType === WALLET_TYPES.corporate) {
        // Export corporate wallets
        await mockCorporateWalletsAPI.exportCorporateWallets({
          search,
          status,
          currency: tab === TABS.all ? "" : tab,
          startDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          endDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          page,
          pageSize,
        });
        toast.success("Corporate wallets export started");
      } else {
        // Export individual wallets
        await apiClient.wallets.exportAllWallets({
          Page: page,
          PageSize: pageSize,
          StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          Search: search,
          status: status,
          fileType,
        });
        toast.success("Individual wallets export started");
      }
    } catch (err) {
      toast.error("Failed to export file");
    }
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const onWalletTypeChange = (value: SetStateAction<string>) => {
    setWalletType(value);
  };

  const mapWalletsData = useMemo(
    () =>
      wallets
        ? wallets?.data?.data?.map((item: MapWalletsDataProps) => {
            return {
              primaryData: {
                id: item?.id,
                walletName: item?.walletName ?? "-",
                accountNumber: item?.accountNumber ?? "-",
              },
              accountNumber: item?.accountNumber ?? "-",
              walletName: item?.walletName ?? "-",
              isRestricted: item?.isRestricted ?? "-",
              isOpen: item?.isOpen ?? "-",
              balance: formatNumber(item?.balance) ?? "-",
              customerName: item?.customerName ?? "-",
              ledgerBalance: formatNumber(item?.ledgerBalance) ?? "-",
              organizationName: item?.organizationName ?? "-",
              overDraft: item?.overDraft ?? "-",
              walletGroup: item?.walletGroup ?? "-",
              walletTier: item?.walletTier ?? "-",
              date:
                moment(item?.dateCreated).format("DD MMM. YYYY hh:mma") ?? "-",
            };
          })
        : [],
    [wallets]
  );

  const mapCorporateWalletsData = useMemo(
    () => corporateWallets?.data?.data || [],
    [corporateWallets]
  );

  const handleCloseWallet = () => {
    // Handle close logic here
    closeWallet(walletId);
  };

  const handleRestrictWallet = () => {
    // Handle restrict logic here
    restrictWallet();
  };

  const handleUnrestrictWallet = async () => {
    // Handle unrestrict logic here
    unrestrictWallet(walletId);
  };

  const handleOpenWallet = async () => {
    // Handle open logic here
    openWallet(walletId);
  };

  const handleRestrictionSelect = (option: any): void => {
    // Handle the selected restriction type
    setRestrictionType(option);
  };

  useEffect(() => {
    if (isRestrictSuccess) {
      setIsConfirmRestrictModalOpen(false);
    }

    if (isUnrestrictSuccess) {
      setIsUnrestrictModalOpen(false);
    }

    if (isCloseSuccess) {
      setIsCloseModalOpen(false);
    }

    if (isOpenSuccess) {
      setIsOpenModalOpen(false);
    }
  }, [isCloseSuccess, isOpenSuccess, isRestrictSuccess, isUnrestrictSuccess]);

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View Wallet",
      value: "view",
      // onClick: (item: { id: string; status: string }) => {
      //   router.replace(`${WALLETS_ROUTE}/${item.id}`);
      // },
      href: (item: Dictionary) => `${WALLETS_ROUTE}/${item}`, // <-- href for Link
    },
    {
      id: 2,
      title: "Restrict/Unrestrict Wallet",
      value: "restrict",
      onClick: (item: any) => {
        if (item.isRestricted) {
          setIsUnrestrictModalOpen(true);
        } else {
          setIsRestrictModalOpen(true);
        }
        setWalletId(item?.id);
      },
    },
    {
      id: 3,
      title: "Close/Open Wallet",
      value: "close",
      onClick: (item: any) => {
        if (item.isOpen) {
          setIsCloseModalOpen(true);
        } else {
          setIsOpenModalOpen(true);
        }
        setWalletId(item?.id);
      },
    },
  ];

  const tableData = {
    data: mapWalletsData || [],
    onSearch: onSearch,
    // setTable: setTable,
    // query: query,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: wallets?.data?.totalPages,
    itemsCount: wallets?.data?.totalCount,
    currentPage: wallets?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    walletType,
  };

  const columns = useMemo(
    () =>
      getWalletColumns({
        moreDropdownMenu,
      }),
    []
  );

  return (
    <RouteGuard>
      <div className="mt-8">
        <DeactivateModal
          open={isCloseModalOpen}
          onOpenChange={setIsCloseModalOpen}
          onConfirm={handleCloseWallet}
          title="Are you sure you want to close this wallet?"
          description="By confirming this action, this wallet will be deactivated and all transactions incoming and outgoing will be subsequently suspended."
          confirmText="Confirm"
          cancelText="Cancel"
          icon={<PiWalletDuotone size={25} color="#FF3A29" />}
          confirmButtonClassName="bg-red-600 hover:bg-red-700"
          isLoading={isLoadingCloseWallet}
        />
        <DeactivateModal
          open={isConfirmRestrictModalOpen}
          onOpenChange={setIsConfirmRestrictModalOpen}
          onConfirm={handleRestrictWallet}
          title="Are you sure you want to restrict this wallet?"
          description={`By confirming this action (${restrictionType?.name}), this wallet will be halted and all transactions incoming will be subsequently suspended.`}
          confirmText="Confirm"
          cancelText="Cancel"
          icon={<PiWallet className="h-6 w-6 text-red-500" />}
          confirmButtonClassName="bg-red-600 hover:bg-red-700"
          isLoading={isRestrictIngWallet}
        />
        <DeactivateModal
          open={isUnrestrictModalOpen}
          onOpenChange={setIsUnrestrictModalOpen}
          onConfirm={handleUnrestrictWallet}
          title="Are you sure you want to unrestrict this wallet?"
          description={`By confirming this action, this wallet will be unrestricted.`}
          confirmText="Confirm"
          cancelText="Cancel"
          icon={<PiWallet className="h-6 w-6 text-green-500" />}
          confirmButtonClassName="bg-gree-600 hover:bg-green-700"
          isLoading={isLoadingisUnrestrict}
        />
        <DeactivateModal
          open={isOpenModalOpen}
          onOpenChange={setIsOpenModalOpen}
          onConfirm={handleOpenWallet}
          title="Are you sure you want to reopen this wallet?"
          description={`By confirming this action, this wallet will be reopened.`}
          confirmText="Confirm"
          cancelText="Cancel"
          icon={<PiWallet className="h-6 w-6 text-green-500" />}
          confirmButtonClassName="bg-gree-600 hover:bg-green-700"
          isLoading={isLoadingisOpen}
        />
        <RestrictionModal
          open={isRestrictModalOpen}
          onOpenChange={setIsRestrictModalOpen}
          onSelect={handleRestrictionSelect}
          setIsConfirmRestrictModalOpen={setIsConfirmRestrictModalOpen}
        />
        <DashboardBanner
          headingText="Wallets overview"
          helperText="An overview of all wallets customer’s management."
        />
        <div className="px-10 my-8">
          {/* <OverviewGrid stats={formattedOrganizationSummaryData} /> */}

          {/* Main Wallet Type Tabs */}
          {/* <CustomTab
            tabs={[
              {
                id: 1,
                label: "INDIVIDUAL WALLETS",
                value: WALLET_TYPES.individual,
              },
              {
                id: 2,
                label: "CORPORATE WALLETS",
                value: WALLET_TYPES.corporate,
              },
            ]}
            onTabChange={onWalletTypeChange}
            tab={walletType}
            className="w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
            itemClassName={
              "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none"
            }
          /> */}

          {/* Sub-tabs for Individual Wallets */}
          {/* {walletType === WALLET_TYPES.individual && (
            <CustomTab
              tabs={[
                {
                  id: 1,
                  label: "ALL",
                  value: TABS.all,
                },
                {
                  id: 2,
                  label: "USD",
                  value: TABS.usd,
                },
                {
                  id: 3,
                  label: "NGN",
                  value: TABS.ngn,
                },
              ]}
              className="w-full grid-cols-3 mb-6"
              onTabChange={onTabChange}
              tab={tab}
              itemClassName="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:font-semibold"
            />
          )} */}

          {/* Render appropriate table based on wallet type */}
          <div className="mt-6">
            {walletType === WALLET_TYPES.individual ? (
              <AllWalletTable tableData={tableData} columns={columns} />
            ) : (
              <CorporateWalletsTable
                wallets={mapCorporateWalletsData}
                onViewWallet={(wallet) => {
                  router.replace(`${WALLETS_ROUTE}/${wallet.id}`);
                }}
                onCloseWallet={(wallet) => {
                  setWalletId(wallet.id);
                  setIsCloseModalOpen(true);
                }}
                onOpenWallet={(wallet) => {
                  setWalletId(wallet.id);
                  setIsOpenModalOpen(true);
                }}
                onRestrictWallet={(wallet) => {
                  setWalletId(wallet.id);
                  setIsRestrictModalOpen(true);
                }}
                onUnrestrictWallet={(wallet) => {
                  setWalletId(wallet.id);
                  setIsUnrestrictModalOpen(true);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </RouteGuard>
  );
};

export default Wallets;
