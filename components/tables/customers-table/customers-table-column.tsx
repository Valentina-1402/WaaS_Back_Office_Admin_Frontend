"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "../data-table/data-table-column-header";
import { BsThreeDotsVertical } from "react-icons/bs";
import Image from "next/image";
// import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import Link from "next/link";
import routesPath from "@/utils/routes";
// import Text from "@/components/ui/text";
// import ArtistDropdownCard from "../user-table/artist-dropdown-card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getCustomersColumns({
  userRef,
  setUserTooltip,
  moreDropdownMenu,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "userId",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Organization ID
        </p>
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
      accessorKey: "accountsCurrency",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Accounts/Currency
        </p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("accountsCurrency")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "totalUsd",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Total USD in wallet
        </p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("totalUsd")}
        </p>
      ),
    },
    {
      accessorKey: "totalNgn",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">
          Total NGN in wallet
        </p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("totalNgn")}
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
            selectedItem={{
              id: row.getValue("organizationId"),
            }}
            id={row.getValue("organizationId")}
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
