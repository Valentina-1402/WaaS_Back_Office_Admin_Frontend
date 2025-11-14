"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getKycColumns({ moreDropdownMenu }: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "no",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">No</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">{row.getValue("no")}</p>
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
          <p className="text-primary-text text-xs">
            {row.getValue("customerName")}
          </p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "organisation",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <FaCircle size={40} />

          <p className="text-primary-text text-xs">
            {row.getValue("organisation")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "kycTier",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">KYC Tier</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("kycTier")}
        </p>
      ),
    },
    {
      accessorKey: "submittedAt",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">
          Date Submitted
        </p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("submittedAt")}
        </p>
      ),
    },

    {
      id: "dropdown",
      size: 100,
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Action</p>
      ),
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
