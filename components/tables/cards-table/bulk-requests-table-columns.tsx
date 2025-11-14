import { ColumnDef } from "@tanstack/react-table";
import { BulkRequestData } from "@/types";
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

export const getBulkRequestsTableColumns = (
  onViewCardRequest?: (request: BulkRequestData) => void
): ColumnDef<BulkRequestData>[] => [
  {
    accessorKey: "organizationId",
    header: "Organisation ID",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">
          {row.getValue("organizationId")}
        </div>
      );
    },
  },
  {
    accessorKey: "organization",
    header: "Organisation",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-xs font-medium text-gray-600">
              {(row.getValue("organization") as string)?.charAt(0)}
            </span>
          </div>
          <span className="font-medium text-sm">
            {row.getValue("organization")}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "requestAmount",
    header: "Request Amount",
    cell: ({ row }) => {
      const amount = row.getValue("requestAmount") as number;
      return (
        <div className="font-medium text-sm">{amount.toLocaleString()}</div>
      );
    },
  },
  {
    accessorKey: "dateRequested",
    header: "Date Requested",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">
          {row.getValue("dateRequested")}
        </div>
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
          case "Approved":
            return "bg-green-100 text-green-800";
          case "Pending":
            return "bg-yellow-100 text-yellow-800";
          case "Modification Requested":
            return "bg-gray-100 text-gray-800";
          case "Rejected":
            return "bg-red-100 text-red-800";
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
      const bulkRequest = row.original;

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
            <DropdownMenuItem onClick={() => onViewCardRequest?.(bulkRequest)}>
              View Card Request
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
