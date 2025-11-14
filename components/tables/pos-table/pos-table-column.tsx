"use client";

import { ColumnDef } from "@tanstack/react-table";
import { POSDevice } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ArrowUp, ArrowDown, Eye } from "lucide-react";
import moment from "moment";

interface GetPOSColumnsProps {
  onViewDevice: (device: POSDevice) => void;
}

export function getPOSColumns({
  onViewDevice,
}: GetPOSColumnsProps): ColumnDef<POSDevice>[] {
  return [
    {
      accessorKey: "id",
      header: ({ column }) => {
        return <p className="h-8 px-2 lg:px-3">No.</p>;
      },
      cell: ({ row }) => {
        return <div className="font-medium">{row.index + 1}</div>;
      },
    },
    {
      accessorKey: "deviceId",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 lg:px-3 hover:bg-transparent"
          >
            Name/Device ID
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        );
      },
      cell: ({ row }) => {
        return <div className="font-medium">{row.getValue("deviceId")}</div>;
      },
    },
    // {
    //   accessorKey: "serialNo",
    //   header: ({ column }) => {
    //     return (
    //       <Button
    //         variant="ghost"
    //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    //         className="h-8 px-2 lg:px-3 hover:bg-transparent"
    //       >
    //         Serial Number
    //         {column.getIsSorted() === "asc" ? (
    //           <ArrowUp className="ml-2 h-4 w-4" />
    //         ) : column.getIsSorted() === "desc" ? (
    //           <ArrowDown className="ml-2 h-4 w-4" />
    //         ) : (
    //           <ArrowUpDown className="ml-2 h-4 w-4" />
    //         )}
    //       </Button>
    //     );
    //   },
    //   cell: ({ row }) => {
    //     return <div className="font-medium">{row.getValue("serialNo")}</div>;
    //   },
    // },
    // {
    //   accessorKey: "modelNo",
    //   header: ({ column }) => {
    //     return (
    //       <Button
    //         variant="ghost"
    //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    //         className="h-8 px-2 lg:px-3 hover:bg-transparent"
    //       >
    //         Model Number
    //         {column.getIsSorted() === "asc" ? (
    //           <ArrowUp className="ml-2 h-4 w-4" />
    //         ) : column.getIsSorted() === "desc" ? (
    //           <ArrowDown className="ml-2 h-4 w-4" />
    //         ) : (
    //           <ArrowUpDown className="ml-2 h-4 w-4" />
    //         )}
    //       </Button>
    //     );
    //   },
    //   cell: ({ row }) => {
    //     return <div className="font-medium">{row.getValue("modelNo")}</div>;
    //   },
    // },
    {
      accessorKey: "assignmentDate",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 lg:px-3 hover:bg-transparent"
          >
            Assignment Date
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = row.getValue("assignmentDate") as string;
        return (
          <div className="font-medium">
            {date ? moment(date).format("DD MMM. YYYY hh:mma") : "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "organization",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 lg:px-3 hover:bg-transparent"
          >
            Organisation
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        );
      },
      cell: ({ row }) => {
        const organization = row.getValue("organization") as any;
        return (
          <div className="font-medium">
            <p>{organization?.name || "N/A"}</p>
            <p>ID: {organization?.id || "N/A"}</p>
          </div>
        );
      },
    },

    {
      accessorKey: "cashierId",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 lg:px-3 hover:bg-transparent"
          >
            Cashier ID
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        );
      },
      cell: ({ row }) => {
        return (
          <div className="font-medium">
            {row.getValue("cashierId") || "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "registrationDate",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 lg:px-3 hover:bg-transparent"
          >
            Registration Date
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = row.getValue("registrationDate") as string;
        return (
          <div className="font-medium">
            {moment(date).format("DD MMM. YYYY hh:mma")}
          </div>
        );
      },
    },

    // {
    //   id: "actions",
    //   header: "Actions",
    //   cell: ({ row }) => {
    //     const device = row.original;
    //     return (
    //       <Button
    //         variant="ghost"
    //         size="sm"
    //         onClick={() => onViewDevice(device)}
    //         className="h-8 w-8 p-0"
    //       >
    //         <Eye className="h-4 w-4" />
    //       </Button>
    //     );
    //   },
    // },
  ];
}
