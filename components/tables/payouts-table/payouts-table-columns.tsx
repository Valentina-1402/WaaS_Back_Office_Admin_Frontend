"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getPayoutsColumns({
  setDropdownItem,
  moreDropdownMenu,
  onPayoutRequest,
  setIsPayoutRequestModalOpen,
}: any = {}): ColumnDef<any>[] {
  return [
    {
      accessorKey: "organisation",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }) => (
        <div>
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("organisation")}
          </p>
          <p className="p-0 text-sm text-primary-text">
            ID: {row?.original?.id}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "payoutBank",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Payout Bank</p>
      ),
      cell: ({ row }) => (
        <div className="flex flex-col">
          <p className="text-primary-text text-sm">
            {row.getValue("payoutBank")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "payoutAccountNumber",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Payout Account Number
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("payoutAccountNumber")}
        </p>
      ),
    },
    {
      accessorKey: "date",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">
          Date Requested
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">{row.getValue("date")}</p>
      ),
    },
    {
      accessorKey: "status",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }) => {
        const value = String(row.getValue("status") || "").toLowerCase();
        const classes =
          value === "approved"
            ? "bg-[#EBF8EB] text-[#34B53A]"
            : value === "pending"
            ? "bg-[#FFF5E6] text-[#F2994A]"
            : "bg-[#FDECEC] text-[#EB5757]";
        return (
          <span className={`px-2 py-1 rounded-[10px] text-xs ${classes}`}>
            {row.getValue("status")}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: () => (
        <p className="text-primary-text text-sm font-semibold">Actions</p>
      ),
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={
              moreDropdownMenu || [
                {
                  id: 1,
                  title: "Payout Request",
                  value: "payout-request",
                  onClick: (item: any) => {
                    if (onPayoutRequest) {
                      onPayoutRequest(item);
                    } else {
                      setIsPayoutRequestModalOpen?.(true);
                    }
                  },
                },
              ]
            }
            id={row.original?.id}
            onSelect={() =>
              setDropdownItem &&
              setDropdownItem({
                id: row.original?.id,
                status: row.getValue("status"),
              })
            }
            selectedItem={{
              id: row.original?.id,
              status: row.getValue("status"),
            }}
            contentClass="rounded-[10px] border-gray-200 p-[5px]"
            dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
            headerTitle="Actions"
            triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
