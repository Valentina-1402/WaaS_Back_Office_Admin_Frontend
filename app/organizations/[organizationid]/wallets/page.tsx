"use client";

import React, { SetStateAction, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useOrganizationWallets } from "@/hooks/use-wallet";
import { useOrganizationById } from "@/hooks/use-organization";
import { formatNumber } from "@/utils/helpers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EyeOff, Eye, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { DataTablePaginationClient } from "@/components/tables/data-table/data-table-pagination-client";
import routesPath from "@/utils/routes";
import { PiMagnifyingGlassDuotone } from "react-icons/pi";
import { useQueryState } from "nuqs";
import { DataTablePagination } from "@/components/tables/data-table/data-table-pagination";

const { ORGANIZATIONS_ROUTE } = routesPath;

interface OrganizationWalletsPageProps {}

const OrganizationWalletsPage: React.FC<OrganizationWalletsPageProps> = () => {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const organizationId = params?.organizationid as string;

  const paths = [
    {
      label: "Organization overview",
      back: true,
      href: `/${ORGANIZATIONS_ROUTE}`,
    },
    {
      label: "wallets",
      href: "",
      isCurrent: true,
    },
  ];

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;

  const { organizationWallets, isLoading: isLoadingWallets } =
    useOrganizationWallets({
      organizationId,
      pageNumber: page,
      Search: search,
    });

  const organizationWalletsData = organizationWallets?.data?.orgWallets || [];

  const [searchValue, setSearchValue] = useState(search);
  const [isSearching, setIsSearching] = useState(false);
  const [visibleAccountNumbers, setVisibleAccountNumbers] = useState<{
    [key: string]: boolean;
  }>({});

  const handleSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
    setIsSearching(true);
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
      setIsSearching(false);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Create a mock table object for pagination
  const mockTable = {
    getState: () => ({
      pagination: {
        pageIndex: parseInt(page) - 1,
        pageSize: parseInt(pageSize),
      },
    }),
    setPageIndex: (index: number) => setPage((index + 1).toString()),
    setPageSize: (size: number) => setPageSize(size.toString()),
    getPageCount: () => organizationWallets?.data?.totalPages || 1,
    getCanPreviousPage: () => parseInt(page) > 1,
    getCanNextPage: () =>
      parseInt(page) < (organizationWallets?.data?.totalPages || 1),
    previousPage: () => setPage((parseInt(page) - 1).toString()),
    nextPage: () => setPage((parseInt(page) + 1).toString()),
    getFilteredRowModel: () => ({
      rows: organizationWalletsData,
    }),
  } as any;

  const toggleAccountNumberVisibility = (walletId: string) => {
    setVisibleAccountNumbers((prev) => ({
      ...prev,
      [walletId]: !prev[walletId],
    }));
  };

  const getDisplayAccountNumber = (accountNumber: string, walletId: string) => {
    const isVisible = visibleAccountNumbers[walletId];
    return isVisible ? accountNumber : `******${accountNumber?.slice(-4)}`;
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />
          <div className="flex items-center justify-between mt-4">
            <h1 className="text-2xl font-semibold text-gray-900">
              Organisation Wallets
            </h1>

            <div className="relative">
              {isSearching ? (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                </div>
              ) : (
                <PiMagnifyingGlassDuotone className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              )}
              <Input
                type="text"
                placeholder="Search"
                value={searchValue}
                onChange={handleSearch}
                className="pl-5 w-64 rounded-[15px] h-[40px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Cards */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoadingWallets ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-[10px] border p-6 ${
                  i === 0
                    ? "border-[#6850F7] bg-gradient-to-br from-[#6850F7] to-[#121B7D]"
                    : "border-[#E7DFFF] bg-[#F9F8FF]"
                }`}
              >
                <div className="flex justify-between items-start">
                  {/* Left side - Wallet name and balance */}
                  <div className="flex-1">
                    <Skeleton
                      className={`h-6 w-48 mb-2 rounded-[4px] ${
                        i === 0 ? "bg-white/20" : "bg-gray-300"
                      }`}
                    />
                    <Skeleton
                      className={`h-8 w-32 mb-4 rounded-[4px] ${
                        i === 0 ? "bg-white/20" : "bg-gray-300"
                      }`}
                    />
                  </div>

                  {/* Middle - Account details */}
                  <div className="flex flex-col gap-4 mr-8">
                    <div className="flex items-center justify-between gap-4">
                      <Skeleton
                        className={`h-4 w-16 rounded-[4px] ${
                          i === 0 ? "bg-white/20" : "bg-gray-300"
                        }`}
                      />
                      <div className="flex items-center gap-2">
                        <Skeleton
                          className={`h-4 w-20 rounded-[4px] ${
                            i === 0 ? "bg-white/20" : "bg-gray-300"
                          }`}
                        />
                        <Skeleton
                          className={`h-4 w-4 ${
                            i === 0 ? "bg-white/20" : "bg-gray-300"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <Skeleton
                        className={`h-4 w-24 rounded-[4px] ${
                          i === 0 ? "bg-white/20" : "bg-gray-300"
                        }`}
                      />
                      <Skeleton
                        className={`h-4 w-20 rounded-[4px] ${
                          i === 0 ? "bg-white/20" : "bg-gray-300"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Right side - Badge and button */}
                  <div className="flex flex-col items-end gap-2">
                    {i === 0 && (
                      <Skeleton className="h-6 w-16 bg-yellow-400/50 rounded-[4px]" />
                    )}
                    <Skeleton
                      className={`h-9 w-20 rounded-[4px] ${
                        i === 0 ? "bg-white/20" : "bg-gray-300"
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : organizationWalletsData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchValue
                ? "No wallets found matching your search."
                : "No wallets found."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {organizationWalletsData?.map((wallet: any, index: number) => (
              <div
                key={wallet.walletId}
                className={`rounded-[10px] border p-6 ${
                  // index === 0
                  //   ? "border-[#6850F7] bg-gradient-to-br from-[#6850F7] to-[#121B7D] text-white"
                  //   :
                  "border-[#E7DFFF] hover:border-gray-300 bg-[#F9F8FF]"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="">
                    <h3
                      className={`font-semibold text-lg mb-1 ${
                        // index === 0 ? "text-white" :
                        "text-gray-900"
                      }`}
                    >
                      {wallet.name || "Unnamed Wallet"}
                    </h3>
                    <div
                      className={`text-2xl font-bold mb-4 ${
                        // index === 0 ? "text-white" :
                        "text-gray-900"
                      }`}
                    >
                      ₦ {formatNumber(wallet.availableBalance || 0)}
                    </div>
                  </div>

                  <div className="flex">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-medium ${
                              // index === 0 ? "text-white" :
                              "text-gray-900"
                            }`}
                          >
                            {" "}
                            Acc. No.:{" "}
                            {wallet.accountNumber &&
                              getDisplayAccountNumber(
                                wallet.accountNumber,
                                wallet.walletId
                              )}
                          </span>
                          <button
                            onClick={() =>
                              toggleAccountNumberVisibility(wallet.walletId)
                            }
                            className={`p-1 rounded hover:bg-opacity-20 ${
                              // index === 0
                              //   // ? "hover:bg-white"
                              //   // :
                              "hover:bg-gray-200"
                            }`}
                          >
                            {visibleAccountNumbers[wallet.walletId] ? (
                              <EyeOff
                                className={`h-4 w-4 ${
                                  // index === 0
                                  //   ? "text-white/60"
                                  //   :
                                  "text-gray-400"
                                }`}
                              />
                            ) : (
                              <Eye
                                className={`h-4 w-4 ${
                                  // index === 0
                                  //   ? "text-white/60"
                                  //   :
                                  "text-gray-400"
                                }`}
                              />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span
                          className={
                            // index === 0 ? "text-white" :
                            "text-gray-600"
                          }
                        >
                          Credits Today:
                        </span>
                        <span
                          className={`font-medium ${
                            // index === 0 ? "text-white" :
                            "text-gray-600"
                          }`}
                        >
                          ₦ {formatNumber(wallet.incomeForToday || 0)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {/* {index === 0 && (
                      <Badge className="bg-[#FFEB99] text-black rounded-[4px] hover:bg-[#FFEB99]">
                        Default
                      </Badge>
                    )} */}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Link
                      href={`/organizations/${organizationId}/wallets/${wallet.walletId}`}
                    >
                      <Button
                        className={`${
                          // index === 0
                          //   ? "bg-white text-primary hover:bg-gray-50"
                          //   :
                          "bg-primary hover:bg-primary text-white"
                        } rounded-[8px] px-4 py-2 flex items-center gap-2`}
                        size="sm"
                      >
                        View
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {organizationWallets?.data?.totalPages > 1 && (
          <div className="mt-8">
            <DataTablePagination
              table={mockTable}
              currentPage={parseInt(page)}
              totalPages={organizationWallets?.data?.totalPages || 1}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationWalletsPage;
