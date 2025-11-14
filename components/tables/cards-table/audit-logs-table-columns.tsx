import { ColumnDef } from "@tanstack/react-table";
// import { AuditLogData } from "@/types";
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

export const getAuditLogsTableColumns = (
  onViewCardDetails?: (card: any) => void
): ColumnDef<any>[] => [
  {
    accessorKey: "id",
    header: "No.",
    cell: ({ row }) => {
      return <div className="font-medium text-sm">{row.getValue("id")}</div>;
    },
  },
  {
    accessorKey: "userId",
    header: "User ID",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("userId")}</div>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      return <div className="font-medium text-sm">{row.getValue("name")}</div>;
    },
  },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">{row.getValue("action")}</div>
      );
    },
  },
  {
    accessorKey: "affectedUser",
    header: "Affected User",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm">
          {row.getValue("affectedUser")}
        </div>
      );
    },
  },
  {
    accessorKey: "details",
    header: "Details",
    cell: ({ row }) => {
      return (
        <div className="font-medium text-sm max-w-xs truncate">
          {row.getValue("details")}
        </div>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      return <div className="font-medium text-sm">{row.getValue("date")}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const auditLog = row.original;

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
            <DropdownMenuItem onClick={() => onViewCardDetails?.(auditLog)}>
              View Card Details
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
