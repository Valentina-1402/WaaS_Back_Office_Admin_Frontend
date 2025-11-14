"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table } from "@tanstack/react-table";
import {
  PiArrowCircleLeftDuotone,
  PiArrowCircleRightDuotone,
} from "react-icons/pi";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  table: Table<any>;
  onPageChange?: (page: number) => void;
}

export function DataTablePagination({
  currentPage,
  totalPages,
  onPageChange,
  table,
}: PaginationProps) {
  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 7; // Show up to 7 page numbers at once

    if (totalPages <= maxVisiblePages) {
      // If we have fewer pages than our max, show all pages
      for (let i = 1; i <= totalPages; i++) {
        if (i) pageNumbers.push(i);
      }
    } else {
      // Always show page 1
      pageNumbers.push(1);

      // If current page is near the beginning
      if (currentPage <= 4) {
        for (let i = 2; i <= 5; i++) {
          if (i > 1 && i < totalPages) pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
      // If current page is near the end
      else if (currentPage >= totalPages - 3) {
        pageNumbers.push("...");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          if (i > 1 && i < totalPages) pageNumbers.push(i);
        }
        pageNumbers.push(totalPages);
      }
      // If current page is in the middle
      else {
        pageNumbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          if (i > 1 && i < totalPages) pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    const cleanedPageNumbers = pageNumbers.filter((item) => item !== undefined);

    return cleanedPageNumbers;
  };

  const handlePageChange = (page: number) => {
    table.setPageIndex(page - 1);
  };

  return (
    <div className="flex items-center justify-center space-x-1">
      <div className="border border-[#B1ABA0] rounded-[15px] flex items-center">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-transparent"
          onClick={() => table.previousPage()}
          disabled={currentPage === 1}
        >
          <PiArrowCircleLeftDuotone size={20} />
          <span className="sr-only">Previous page</span>
        </Button>

        {getPageNumbers().map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className="px-2">
              ...
            </span>
          ) : (
            <Button
              key={`page-${page}`}
              variant={currentPage === page ? "default" : "outline"}
              className={`h-full border-none ${
                currentPage === page ? "bg-primary text-primary-foreground" : ""
              }`}
              onClick={() => handlePageChange(Number(page))}
            >
              {page}
            </Button>
          )
        )}

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-transparent"
          onClick={() => table.nextPage()}
          disabled={currentPage === totalPages}
        >
          <PiArrowCircleRightDuotone size={20} />
          <span className="sr-only">Next page</span>
        </Button>
      </div>
    </div>
  );
}
