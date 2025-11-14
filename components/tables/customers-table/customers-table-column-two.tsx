"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

export function getCustomersColumnsTwo({
  moreDropdownMenu,
  setDropdownItem,
  setIsModalOpen,
  setIsActivateModalOpen,
  setIsDeactivateModalOpen,
  setIsModificationModalOpen,
  setCustomerId,
  setOpenCustomerModal,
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
          {/* <DropdownComponent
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
          /> */}

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-[10px] border-gray-200 p-[5px]"
            >
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => {
                  setOpenCustomerModal(true);
                  setCustomerId(row.original.userId);
                }}
                className="cursor-pointer rounded-[8px]"
              >
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setCustomerId(row.original.userId);
                  setDropdownItem({
                    id: row.original.userId,
                    status: row.original.status,
                  });
                  row.original.status === "Active"
                    ? setIsDeactivateModalOpen(true)
                    : setIsActivateModalOpen(true);
                }}
                className="cursor-pointer rounded-[8px]"
              >
                {row.original.status === "Active"
                  ? "Deactivate customer"
                  : "Activate customer"}
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                onClick={() => {
                  setCustomerId(row.original.userId);
                  setIsModificationModalOpen(true);
                }}
              >
                Request Modification
              </DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
