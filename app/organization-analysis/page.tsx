"use client";

import React, { useMemo, useEffect, useState } from "react";
import { useQueryState } from "nuqs";
import { useOrganizations } from "@/hooks/use-organization";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import moment from "moment";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import SimplePagination from "@/components/shareables/simple-pagination";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";

const OrganizationCard = ({ org }: { org: any }) => {
  const statusColor = (status: string) => {
    switch ((status || "").toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="rounded-[15px] border-gray-200">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-primary-text font-semibold text-sm">{org?.name || "--"}</h3>
          <Badge className={`text-xs ${statusColor(org?.status || "")}`}>{org?.status || "--"}</Badge>
        </div>
        <div className="mt-3 text-xs text-gray-600">
          <p>
            Org. ID: <span className="text-primary-text font-medium">{org?.id || "--"}</span>
          </p>
          <p>
            Date Joined: {org?.dateJoined ? moment(org.dateJoined).format("DD MMM. YYYY") : "--"}
          </p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div>
            <p className="text-[11px] text-gray-500">Customers</p>
            <p className="text-sm font-semibold text-primary-text">{org?.noOfCustomers ?? "--"}</p>
          </div>
          <div>
            <p className="text-[11px] text-gray-500">Wallets</p>
            <p className="text-sm font-semibold text-primary-text">{org?.noOfWallets ?? "--"}</p>
          </div>
          <div>
            <p className="text-[11px] text-gray-500">Cards</p>
            <p className="text-sm font-semibold text-primary-text">{org?.noOfCards ?? "--"}</p>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <Link href={`/organization-analysis/${org?.id || ""}`}>
            <Button variant="outline" className="rounded-[10px]">View details</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

const OrganizationAnalysis = () => {
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize] = useQueryState("PageSize", { defaultValue: "12" });
  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const [searchValue, setSearchValue] = useState(search || "");

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchValue || "");
    }, 500);
    return () => clearTimeout(t);
  }, [searchValue, setSearch]);

  useEffect(() => {
    setSearchValue(search || "");
  }, [search]);

  const { organizations, isLoading } = useOrganizations({
    Page: page,
    PageSize: pageSize,
    Search: search,
    listType: "all",
  });

  const items = organizations?.data?.data || [];
  const totalPages = organizations?.data?.totalPages || 1;
  const currentPage = Number(organizations?.data?.page || page || 1);
  const pageSizeNum = Number(pageSize) || 12;

  // Generate page numbers similar to DataTablePagination
  const pageNumbers = useMemo(() => {
    const numbers: (number | string)[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) numbers.push(i);
    } else {
      numbers.push(1);
      if (currentPage <= 4) {
        for (let i = 2; i <= 5; i++) numbers.push(i);
        numbers.push("...");
        numbers.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        numbers.push("...");
        for (let i = totalPages - 4; i <= totalPages - 1; i++) numbers.push(i);
        numbers.push(totalPages);
      } else {
        numbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) numbers.push(i);
        numbers.push("...");
        numbers.push(totalPages);
      }
    }
    return numbers.filter((n) => n !== undefined);
  }, [currentPage, totalPages]);

  const handlePrev = () => {
    const prev = Math.max(1, currentPage - 1);
    setPage(String(prev));
  };

  const handleNext = () => {
    const next = Math.min(totalPages, currentPage + 1);
    setPage(String(next));
  };

  const handleGoTo = (p: number) => {
    setPage(String(p));
  };

  return (
    <div className="px-6 py-6">
      <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
        <h1 className="text-xl font-semibold text-gray-800">Organization Analysis</h1>
        <div className="flex items-center gap-3 w-full sm:w-auto sm:flex-1 justify-end">
          <div className="relative w-full max-w-sm">
            <Input
              placeholder="Search organizations"
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                setPage("1");
              }}
              className="pl-9 rounded-[15px]"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-sm text-muted-foreground whitespace-nowrap">
            Page {currentPage} of {totalPages}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: pageSizeNum }).map((_, idx) => (
              <Card key={idx} className="rounded-[15px] border-gray-200">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-40" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-4 w-12" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-4 w-12" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-4 w-12" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Skeleton className="h-9 w-28 rounded-[10px]" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-gray-500">No organizations found.</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((org: any) => (
              <OrganizationCard key={org.id} org={org} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <SimplePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => setPage(String(p))}
            />
          )}
        </>
      )}
    </div>
  );
};

export default OrganizationAnalysis;
