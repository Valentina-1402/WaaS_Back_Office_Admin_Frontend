"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye, EyeOff, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Director {
  id: string;
  customerId: string;
  organizationId: string;
  firstName: string;
  lastName: string;
  middleName: string;
  dob: string;
  email: string;
  phoneNumber: string;
  address: string;
  meterNumber?: string;
  bvn: string;
  nin: string;
  nationality: string;
  isDirectorBVNVerified: boolean;
  isDirectorNINVerified: boolean;
  isDirectorAddressVerified: boolean;
  dateCreated: string;
  dateUpdated: string;
  fullName: string;
}

export function getDirectorsColumns({
  onEdit,
  onRemove,
  onViewDetails,
}: {
  onEdit?: (director: Director) => void;
  onRemove?: (director: Director) => void;
  onViewDetails?: (director: Director) => void;
}): ColumnDef<Director>[] {
  return [
    {
      accessorKey: "firstName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">First Name</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("firstName")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "lastName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Last Name</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm font-medium">
            {row.getValue("lastName")}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "bvn",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">BVN</p>
      ),
      cell: ({ row }) => {
        const [isVisible, setIsVisible] = React.useState(false);
        const bvn = row.getValue("bvn") as string;

        return (
          <div className="flex items-center gap-x-2">
            <p className="text-primary-text text-sm">
              {isVisible ? bvn : "**********"}
            </p>
            <button
              onClick={() => setIsVisible(!isVisible)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              {isVisible ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        );
      },
    },
    {
      accessorKey: "nin",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">NIN</p>
      ),
      cell: ({ row }) => {
        const [isVisible, setIsVisible] = React.useState(false);
        const nin = row.getValue("nin") as string;

        return (
          <div className="flex items-center gap-x-2">
            <p className="text-primary-text text-sm">
              {isVisible ? nin : "**********"}
            </p>
            <button
              onClick={() => setIsVisible(!isVisible)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              {isVisible ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        );
      },
    },
    {
      accessorKey: "address",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Address</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm whitespace-nowrap">
            {(row.getValue("address") as string) || "-"}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "meterNumber",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Meter Number</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-sm whitespace-nowrap">
            {(row.getValue("meterNumber") as string) || "-"}
          </p>
        </div>
      ),
    },
    // {
    //   accessorKey: "nationality",
    //   header: ({ column }) => (
    //     <p className="text-primary-text text-sm font-semibold">Nationality</p>
    //   ),
    //   cell: ({ row }) => (
    //     <div className="flex items-center gap-x-2">
    //       <p className="text-primary-text text-sm">
    //         {row.getValue("nationality") || "Nigerian"}
    //       </p>
    //     </div>
    //   ),
    // },
    {
      accessorKey: "verificationStatus",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }) => {
        const isVerified =
          row.original.isDirectorBVNVerified &&
          row.original.isDirectorNINVerified &&
          row.original.isDirectorAddressVerified;

        return (
          <div className="flex items-center gap-x-2">
            {isVerified ? (
              <div className="flex items-center gap-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium">Verified</span>
              </div>
            ) : (
              <span className="text-sm text-gray-600">Unverified</span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <div className="flex items-center justify-end">
            <DropdownMenu>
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
                <DropdownMenuItem
                  onClick={() => onViewDetails?.(row.original)}
                  className="flex items-center gap-2 rounded-[10px] p-2 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </DropdownMenuItem>
                {onEdit && (
                  <DropdownMenuItem
                    onClick={() => onEdit(row.original)}
                    className="flex items-center gap-2 rounded-[10px] p-2 cursor-pointer"
                  >
                    <Edit className="h-4 w-4" />
                    Edit Director
                  </DropdownMenuItem>
                )}
                {onRemove && (
                  <DropdownMenuItem
                    onClick={() => onRemove(row.original)}
                    className="flex items-center gap-2 text-red-600 rounded-[10px] p-2 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove Director
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];
}
