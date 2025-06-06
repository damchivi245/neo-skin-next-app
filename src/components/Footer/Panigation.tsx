"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@mui/material";

import React from "react";

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  setItemsPerPage: (n: number) => void;
  setCurrentPage: (n: number) => void;
}

export const Pagination = ({
  totalItems,
  currentPage,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  setCurrentPage,
}: PaginationProps) => {
  if (totalItems === 0) return null;

  const renderPageNumbers = () => {
    const visiblePages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        visiblePages.push(i);
      }
    }

    return visiblePages.map((page, index, arr) => {
      const prev = arr[index - 1];
      return (
        <React.Fragment key={page}>
          {prev && page - prev > 1 && <span className="px-0 text-sm">...</span>}
          <Button
            variant={currentPage === page ? "contained" : "outlined"}
            size="small"
            onClick={() => setCurrentPage(page)}
            className="w-8 h-8 p-0"
          >
            {page}
          </Button>
        </React.Fragment>
      );
    });
  };

  return (
    <div className="flex flex-col items-center justify-between gap-4 pt-4 border-t sm:flex-row">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Show</span>
        <Select
          value={itemsPerPage.toString()}
          onValueChange={(value) => {
            setItemsPerPage(Number(value));
            setCurrentPage(1);
          }}
        >
          <SelectTrigger className="w-16 h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[5, 10, 20, 50].map((item) => (
              <SelectItem key={item} value={item.toString()}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span>of {totalItems} items</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">{renderPageNumbers()}</div>
      </div>

      <div className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
};
