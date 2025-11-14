"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getKycColumnsTwo({
  moreDropdownMenu,
  setDropdownItem,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "userId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">User ID</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("userId")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "organisation",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />

          <p className="text-primary-text text-xs">
            {row.getValue("organisation")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "customerName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Customer Name</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />

          <p className="text-primary-text text-xs">
            {row.getValue("customerName")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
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
            id={row.getValue("userId")}
            onSelect={() =>
              setDropdownItem({
                id: row.getValue("userId"),
                status: row.getValue("status"),
              })
            }
            selectedItem={{
              id: row.getValue("userId"),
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
