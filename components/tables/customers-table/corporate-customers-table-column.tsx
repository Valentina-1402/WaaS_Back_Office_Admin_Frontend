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

export function getCorporateCustomersColumns({
  moreDropdownMenu,
  setIsActivateModalOpen,
  setIsDeactivateModalOpen,
  setIsModificationModalOpen,
  setDropdownItem,
  setCustomerId,
}: any): ColumnDef<any>[] {
  return [
    // {
    //   accessorKey: "userId",

    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">ID</p>
    //   ),
    //   cell: ({ row }: any) => (
    //     <div className="flex gap-x-2">
    //       <p className="p-0 text-sm text-primary-text">{row.getValue("id")}</p>
    //     </div>
    //   ),
    // },
    {
      accessorKey: "no",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">No.</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <p className="p-0 text-sm text-primary-text">{row.getValue("no")}</p>
        </div>
      ),
    },
    {
      accessorKey: "businessName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Business Name</p>
      ),
      cell: ({ row }: any) => {
        return (
          <div className="flex items-center gap-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
            <FaCircle size={40} />
            <p className="text-primary-text text-xs font-medium">
              {row.getValue("businessName")}
            </p>
          </div>
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "organisation",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Organisation</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {row.getValue("organisation")}
          </p>
        </div>
      ),
    },
    // {
    //   accessorKey: "rcNumber",
    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">RC Number</p>
    //   ),
    //   cell: ({ row }: any) => (
    //     <div className="flex items-center gap-x-2">
    //       <p className="text-primary-text text-xs">
    //         {row.getValue("rcNumber")}
    //       </p>
    //     </div>
    //   ),
    // },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => {
        const status = row.getValue("status");
        const getStatusStyles = (status: string) => {
          switch (status.toLowerCase()) {
            case "approved":
              return "bg-[#EBF8EB] text-[#34B53A]";
            case "pending":
              return "bg-[#FFF7E5] text-[#FF9900]";
            case "modification required":
              return "bg-[#FEE2E2] text-[#EF4444]";
            default:
              return "bg-[#EDEEF1] text-[#47536C]";
          }
        };

        return (
          <div className="flex items-center gap-x-2">
            <p
              className={`p-0 text-xs px-2 py-1 rounded-[10px] text-center ${getStatusStyles(
                status
              )}`}
            >
              {status}
            </p>
          </div>
        );
      },
    },
    {
      accessorKey: "dateSubmitted",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">
          Date Submitted
        </p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">
            {row.getValue("dateSubmitted")}
          </p>
        </div>
      ),
    },
    // {
    //   accessorKey: "approvalReference",
    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">
    //       Approval Reference
    //     </p>
    //   ),
    //   cell: ({ row }: any) => (
    //     <div className="flex items-center gap-x-2">
    //       <p className="text-primary-text text-xs">
    //         {row.getValue("approvalReference") || "N/A"}
    //       </p>
    //     </div>
    //   ),
    // },

    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          {/* <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            selectedItem={{
              id: row.original.userId,
            }}
            id={row.original.userId}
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
              <Link
                href={`/organizations/corporate-customers/${row.original.id}`}
              >
                <DropdownMenuItem className="cursor-pointer rounded-[8px]">
                  View Details
                </DropdownMenuItem>
              </Link>
              <DropdownMenuItem
                onClick={() => {
                  setCustomerId(row.original.id);
                  setDropdownItem({
                    id: row.original.userId,
                    status: row.original.status,
                  });
                  row.original.isActive
                    ? setIsDeactivateModalOpen(true)
                    : setIsActivateModalOpen(true);
                }}
                className="cursor-pointer rounded-[8px]"
              >
                {row.original.isActive
                  ? "Deactivate customer"
                  : "Activate customer"}
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                onClick={() => {
                  setCustomerId(row.original.id);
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
