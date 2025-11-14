"use client";

import React, { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { PiArrowCircleLeftDuotone, PiArrowCircleRightDuotone } from "react-icons/pi";

export interface SimplePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export default function SimplePagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: SimplePaginationProps) {
  const pageNumbers = useMemo(() => {
    const numbers: (number | string)[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) numbers.push(i);
    } else {
      numbers.push(1);
      if (currentPage <= 4) {
        for (let i = 2; i <= 5; i++) numbers.push(i);
        numbers.push("...");
        numbers.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        numbers.push("...");
        for (let i = totalPages - 4; i <= totalPages - 1; i++) numbers.push(i);
        numbers.push(totalPages);
      } else {
        numbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) numbers.push(i);
        numbers.push("...");
        numbers.push(totalPages);
      }
    }
    return numbers.filter((n) => n !== undefined);
  }, [currentPage, totalPages]);

  const handlePrev = () => {
    const prev = Math.max(1, currentPage - 1);
    onPageChange(prev);
  };

  const handleNext = () => {
    const next = Math.min(totalPages, currentPage + 1);
    onPageChange(next);
  };

  const handleGoTo = (p: number) => {
    onPageChange(p);
  };

  if (totalPages <= 1) return null;

  return (
    <div className={`mt-6 flex items-center justify-center ${className || ""}`}>
      <div className="border border-[#B1ABA0] rounded-[15px] flex items-center">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-transparent"
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          <PiArrowCircleLeftDuotone size={20} />
          <span className="sr-only">Previous page</span>
        </Button>

        {pageNumbers.map((p, idx) =>
          p === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-2">
              ...
            </span>
          ) : (
            <Button
              key={`page-${p}`}
              variant={currentPage === p ? "default" : "outline"}
              className={`border-none ${currentPage === p ? "bg-primary text-primary-foreground" : ""}`}
              onClick={() => handleGoTo(Number(p))}
            >
              {p as number}
            </Button>
          )
        )}

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-transparent"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          <PiArrowCircleRightDuotone size={20} />
          <span className="sr-only">Next page</span>
        </Button>
      </div>
    </div>
  );
}