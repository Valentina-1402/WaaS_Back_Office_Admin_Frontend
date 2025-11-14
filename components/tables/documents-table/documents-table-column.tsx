"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { FileText, MoreHorizontal, Eye, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DocumentItem {
  id: string;
  documentName: string;
  documentUrl: string;
  dateSubmitted: string;
  status: "verified" | "unverified";
}

export const getDocumentsColumns = (): ColumnDef<DocumentItem>[] => [
  {
    accessorKey: "id",
    header: "No.",
    cell: ({ row, table }) => {
      const rowIndex = table
        .getRowModel()
        .rows.findIndex((r) => r.id === row.id);
      return <div className="text-sm text-gray-900">{rowIndex + 1}</div>;
    },
  },
  {
    accessorKey: "documentName",
    header: "Document",
    cell: ({ row }) => (
      <div className="text-sm text-gray-900">
        {row.getValue("documentName")}
      </div>
    ),
  },
  {
    accessorKey: "documentUrl",
    header: "Document URL",
    cell: ({ row }) => (
      <div className="text-sm text-gray-500 max-w-xs truncate">
        {row.getValue("documentUrl")}
      </div>
    ),
  },
  {
    accessorKey: "dateSubmitted",
    header: "Date Submitted",
    cell: ({ row }) => (
      <div className="text-sm text-gray-500">
        {row.getValue("dateSubmitted")}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const isVerified = status === "verified";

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
              <span className="text-sm font-medium text-green-600">
                Verified
              </span>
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
      const documentUrl = row.original.documentUrl;
      const documentName = row.original.documentName;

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
                onClick={() => window.open(documentUrl, "_blank")}
                className="flex items-center gap-2 rounded-[10px] cursor-pointer"
              >
                <Eye className="h-4 w-4" />
                View Document
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = documentUrl;
                  link.download = `${documentName.replace(/\s+/g, "_")}.pdf`;
                  link.target = "_blank";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Document
              </DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
