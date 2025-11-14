"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  PiMagnifyingGlassDuotone,
  PiMagnifyingGlassPlusFill,
  PiArrowCircleLeftDuotone,
  PiArrowCircleRightDuotone,
} from "react-icons/pi";
import { useUnassignedPOSDevices } from "@/hooks/use-pos";
import moment from "moment";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

interface POSRequest {
  id: string;
  organisation: {
    name: string;
    id: string;
  };
  dateRequested: string;
}

interface AvailablePOSTerminal {
  id: string;
  deviceId: string;
  serialNumber: string;
  modelNumber: string;
  registrationDate: string;
}

interface AssignPOSTerminalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: POSRequest | null;
  onSelectTerminal: (terminal: AvailablePOSTerminal) => void;
  onBack: () => void;
}

const AssignPOSTerminalModal = ({
  open,
  onOpenChange,
  request,
  onSelectTerminal,
  onBack,
}: AssignPOSTerminalModalProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  // Fetch unassigned devices directly
  const {
    devices: unassignedDevices,
    isLoading: isLoadingUnassigned,
    error: unassignedError,
    pageCount: unassignedPageCount,
    itemsCount: unassignedItemsCount,
    currentPage: unassignedCurrentPageData,
  } = useUnassignedPOSDevices(
    {
      Page: page.toString(),
      PageSize: pageSize.toString(),
      Search: searchTerm,
    },
    {
      enabled: open, // Only fetch when modal is open
    }
  );

  useEffect(() => {
    setCurrentPage(unassignedCurrentPageData);
  }, [unassignedCurrentPageData]);

  // Map unassigned devices to the expected format
  const availableTerminals: AvailablePOSTerminal[] = useMemo(() => {
    if (!unassignedDevices) return [];

    return unassignedDevices.map((device: any) => ({
      id: device.id || device.deviceID,
      deviceId: device.deviceID || device.id,
      serialNumber: device.serialNo || device.serialNumber || "N/A",
      modelNumber: device.modelNo || device.modelNumber || "N/A",
      registrationDate: device.createdAt || device.registrationDate || "N/A",
    }));
  }, [unassignedDevices]);

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Reset pagination when modal opens/closes
  useEffect(() => {
    if (open) {
      setCurrentPage(1);
      setSearchTerm("");
    } else {
      // Reset pagination when modal closes
      setCurrentPage(1);
      setPageSize(10);
    }
  }, [open]);

  // Reset pagination when search changes
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // The hook will automatically refetch with the new search term
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // No need to filter locally since the API handles search
  const filteredTerminals = availableTerminals;

  // Define columns for the table
  const columns = [
    {
      accessorKey: "deviceId",
      header: "Name/Device ID",
    },
    // {
    //   accessorKey: "serialNumber",
    //   header: "Serial Number",
    // },
    // {
    //   accessorKey: "modelNumber",
    //   header: "Model Number",
    // },
    {
      accessorKey: "registrationDate",
      header: "Registration Date",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <Button
          onClick={() => onSelectTerminal(row.original)}
          className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[15px]"
        >
          Select
        </Button>
      ),
    },
  ];

  if (!request) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-6xl max-h-[90vh] p-0 overflow-y-scroll border-0">
        <div className="flex flex-col h-full">
          {/* Header Section - Fixed */}
          <div className="p-6 pb-4">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-2xl font-semibold text-left">
                    Assign POS Terminal
                  </DialogTitle>
                  <div className="flex items-start gap-6 mt-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-900 rounded-full"></div>
                      <div>
                        <p className="text-sm text-primary-text">
                          {request.organisation.name}
                        </p>
                        <p className="text-sm text-primary-text">
                          Org. ID: {request.organisation.id}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-primary-text">
                        Request Date: {request.dateRequested}
                      </p>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={onBack}
                  className="text-gray-600 border-none hover:bg-transparent"
                >
                  ← Back
                </Button>
              </div>
            </DialogHeader>

            {/* Available Terminals Summary and Search - Fixed */}
            <div className="flex items-center justify-between mt-6 mb-4">
              <div className="flex items-center gap-4">
                <p className="text-lg font-medium">
                  {unassignedItemsCount} POS Available Terminals
                </p>
              </div>
              <div className="relative">
                <PiMagnifyingGlassDuotone className="absolute right-3 top-[55%] transform -translate-y-1/2 text-primary-text w-4 h-4" />
                <Input
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64 border-[#B1ABA0] rounded-[15px] h-[40px]"
                />
              </div>
            </div>
          </div>

          {/* Table Section - Scrollable */}
          <div className="flex-1 px-6 pb-6 overflow-hidden">
            {isLoadingUnassigned ? (
              <div className="w-full">
                <div className="rounded-md overflow-hidden">
                  <Table className="">
                    <TableHeader>
                      <TableRow className="border-none first:rounded-md">
                        <TableHead className="px-5 relative justify-start items-start border-0 rounded-tl-[15px] bg-secondary-foreground">
                          Name/Device ID
                        </TableHead>
                        <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                          Serial Number
                        </TableHead>
                        <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                          Model Number
                        </TableHead>
                        <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                          Registration Date
                        </TableHead>
                        <TableHead className="px-5 relative justify-start items-start border-0 rounded-tr-[15px] bg-secondary-foreground w-[50px]">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Array(5)
                        .fill(0)
                        .map((_, rowIndex) => (
                          <TableRow
                            key={`skeleton-row-${rowIndex}`}
                            className="border-b border-gray-200 bg-white"
                          >
                            {Array(5)
                              .fill(0)
                              .map((_, colIndex) => (
                                <TableCell
                                  key={`skeleton-cell-${rowIndex}-${colIndex}`}
                                  className="px-5 py-4 text-sm"
                                >
                                  <Skeleton className="bg-gray-200 animate-pulse h-4 w-[80%]" />
                                </TableCell>
                              ))}
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ) : (
              <div className="h-full overflow-auto">
                <div className="w-full">
                  <div className="rounded-md overflow-hidden">
                    <Table className="">
                      <TableHeader>
                        <TableRow className="border-none first:rounded-md">
                          <TableHead className="px-5 relative justify-start items-start border-0 rounded-tl-[15px] bg-secondary-foreground">
                            Name/Device ID
                          </TableHead>
                          {/* <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                            Serial Number
                          </TableHead>
                          <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                            Model Number
                          </TableHead> */}
                          <TableHead className="px-5 relative justify-start items-start border-0 bg-secondary-foreground">
                            Registration Date
                          </TableHead>
                          <TableHead className="px-5 relative justify-start items-start border-0 rounded-tr-[15px] bg-secondary-foreground w-[50px]">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTerminals.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                              {availableTerminals.length === 0
                                ? "No unassigned POS terminals available."
                                : "No terminals match your search."}
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredTerminals.map((terminal) => (
                            <TableRow
                              key={terminal.id}
                              className="border-b border-gray-200 bg-white"
                            >
                              <TableCell className="px-5 py-4 text-sm relative">
                                {terminal.deviceId}
                              </TableCell>
                              {/* <TableCell className="px-5 py-4 text-sm relative">
                                {terminal.serialNumber}
                              </TableCell>
                              <TableCell className="px-5 py-4 text-sm relative">
                                {terminal.modelNumber}
                              </TableCell> */}
                              <TableCell className="px-5 py-4 text-sm relative">
                                {moment(terminal.registrationDate).format(
                                  "YYYY-MM-DD"
                                )}
                              </TableCell>
                              <TableCell className="px-5 py-4 text-sm relative">
                                <Button
                                  onClick={() => onSelectTerminal(terminal)}
                                  className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[15px]"
                                >
                                  Select
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Custom Pagination Controls */}
                <div className="py-3 px-5">
                  {/* Pagination Buttons - Matching DataTable Style */}
                  <div className="flex items-center justify-center space-x-1">
                    <div className="border border-[#B1ABA0] rounded-[15px] flex items-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full hover:bg-transparent"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage <= 1 || unassignedPageCount <= 1}
                      >
                        <PiArrowCircleLeftDuotone size={20} />
                        <span className="sr-only">Previous page</span>
                      </Button>

                      {Array.from(
                        {
                          length: Math.min(7, unassignedPageCount),
                        },
                        (_, i) => {
                          const pageNum = i + 1;
                          return (
                            <Button
                              key={pageNum}
                              variant={
                                currentPage === pageNum ? "default" : "outline"
                              }
                              className={`h-full border-none ${
                                unassignedCurrentPageData === pageNum
                                  ? "bg-primary text-primary-foreground"
                                  : ""
                              }`}
                              onClick={() => handlePageChange(pageNum)}
                            >
                              {pageNum}
                            </Button>
                          );
                        }
                      )}

                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full hover:bg-transparent"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage >= unassignedPageCount} // Disable next button since we're not using pagination
                      >
                        <PiArrowCircleRightDuotone size={20} />
                        <span className="sr-only">Next page</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssignPOSTerminalModal;
