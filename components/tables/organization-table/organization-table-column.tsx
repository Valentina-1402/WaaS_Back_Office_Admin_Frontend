"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getOrganizationColumns({
  setDropdownItem,
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "organisation",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />
          <p className="p-0 text-xs text-primary-text">
            {row.getValue("organisation")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: "noOfWallets",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          No. of wallets
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("noOfWallets")}
        </p>
      ),
    },
    {
      accessorKey: "noOfCards",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">No. of cards</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("noOfCards")}
        </p>
      ),
    },
    {
      accessorKey: "dateJoined",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date joined</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("dateJoined")}
        </p>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => (
        <p
          className={`p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center ${
            row.getValue("status").toLowerCase() === "active"
              ? "bg-[#EBF8EB] text-[#34B53A]"
              : "bg-[#EDEEF1]"
          }`}
        >
          {row.getValue("status")}
        </p>
      ),
    },

    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            id={row.original.organizationId}
            onSelect={() =>
              setDropdownItem({
                id: row.original.organizationId,
                status: row.original.status,
              })
            }
            selectedItem={{
              id: row.original.organizationId,
              status: row.original.status,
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
