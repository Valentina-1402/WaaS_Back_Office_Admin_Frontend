"use client";

import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { type Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import React from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { CiViewColumn } from "react-icons/ci";

interface DataTableViewOptionsProps<TData> {
  table: Table<TData>;
}

export function DataTableView<TData>({
  table,
}: DataTableViewOptionsProps<TData>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <CiViewColumn className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 px-3 py-4">
        <h4 className="text-sm">Manage Colmns</h4>
        <DropdownMenuSeparator />
        {table
          ?.getAllColumns()
          .filter(
            (column) =>
              typeof column.accessorFn !== "undefined" && column.getCanHide()
          )
          .map((column) => {
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value: any) =>
                  column.toggleVisibility(!!value)
                }
                // iconType="custom"
                // icon={<IoMdEye color="#147A7A" size={15} />}
                // iconClose={<IoMdEyeOff color="#0000008F" size={15} />}
              >
                <div className="text-sm">{column.id}</div>
              </DropdownMenuCheckboxItem>
            );
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
