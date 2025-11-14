"use client";
import * as React from "react";
import { useDataTable } from "@/hooks/use-data-table";
import { DataTable } from "../data-table";
import { getCorporateWalletsColumns } from "./corporate-wallets-table-column";

interface CorporateWalletsTableProps {
  wallets: any[];
  onViewWallet?: (wallet: any) => void;
  onCloseWallet?: (wallet: any) => void;
  onOpenWallet?: (wallet: any) => void;
  onRestrictWallet?: (wallet: any) => void;
  onUnrestrictWallet?: (wallet: any) => void;
}

export function CorporateWalletsTable({
  wallets,
  onViewWallet,
  onCloseWallet,
  onOpenWallet,
  onRestrictWallet,
  onUnrestrictWallet,
}: CorporateWalletsTableProps) {
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View",
      value: "view",
      onClick: (item: { id: string }) => {
        onViewWallet?.(item);
      },
    },
    {
      id: 2,
      title: "Close Wallet",
      value: "close",
      onClick: (item: { id: string }) => {
        onCloseWallet?.(item);
      },
    },
    {
      id: 3,
      title: "Open Wallet",
      value: "open",
      onClick: (item: { id: string }) => {
        onOpenWallet?.(item);
      },
    },
    {
      id: 4,
      title: "Restrict Wallet",
      value: "restrict",
      onClick: (item: { id: string }) => {
        onRestrictWallet?.(item);
      },
    },
    {
      id: 5,
      title: "Unrestrict Wallet",
      value: "unrestrict",
      onClick: (item: { id: string }) => {
        onUnrestrictWallet?.(item);
      },
    },
  ];

  const columns = React.useMemo(
    () => getCorporateWalletsColumns({ moreDropdownMenu }),
    [moreDropdownMenu]
  );

  const { table } = useDataTable({
    data: wallets,
    columns,
    pageCount: Math.ceil(wallets.length / 10),
    initialState: {
      pagination: {
        pageSize: 10,
        pageIndex: 0,
      },
    },
  });

  return (
    <DataTable
      table={table}
      tableData={{
        data: wallets,
        pageCount: Math.ceil(wallets.length / 10),
        itemsCount: wallets.length,
        currentPage: 1,
        table,
      }}
      className="rounded-lg bg-card"
      showPagination={wallets.length > 10}
    />
  );
}
