import { ColumnDef } from "@tanstack/react-table";
import { OrganizationCardData } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const getOrganizationCardsTableColumns = (
  onBlockCard?: (card: OrganizationCardData) => void,
  onViewCardDetails?: (card: OrganizationCardData) => void
): ColumnDef<OrganizationCardData>[] => [
  {
    accessorKey: "id",
    header: "No.",
    cell: ({ row }) => {
      return <div className="font-medium text-sm">{row.index + 1}</div>;
    },
  },
  {
    accessorKey: "fullName",
    header: "Full Name",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("fullName")}</div>
      );
    },
  },
  {
    accessorKey: "accountNumber",
    header: "Account Number",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">
          {row.getValue("accountNumber")}
        </div>
      );
    },
  },
  {
    accessorKey: "cardPAN",
    header: "Card PAN",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("cardPAN")}</div>
      );
    },
  },
  {
    accessorKey: "cardType",
    header: "Card Type",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("cardType")}</div>
      );
    },
  },
  {
    accessorKey: "issueDate",
    header: "Issue Date",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("issueDate")}</div>
      );
    },
  },
  {
    accessorKey: "expiryDate",
    header: "Expiry Date",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("expiryDate")}</div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const getStatusColor = (status: string) => {
        switch (status) {
          case "Active":
            return "bg-green-100 text-green-800";
          case "Blocked":
            return "bg-red-100 text-red-800";
          case "Expired":
            return "bg-gray-100 text-gray-800";
          case "Suspended":
            return "bg-yellow-100 text-yellow-800";
          default:
            return "bg-gray-100 text-gray-800";
        }
      };

      return <Badge className={`${getStatusColor(status)}`}>{status}</Badge>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const card = row.original;

      return (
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
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onViewCardDetails?.(card)}
              className="rounded-[8px] cursor-pointer text-sm"
            >
              View Card Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onBlockCard?.(card)}
              className="rounded-[8px] cursor-pointer text-sm"
            >
              Block Card
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
