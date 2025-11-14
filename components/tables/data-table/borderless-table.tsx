"use client";
import {
  ColumnDef,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Charge } from "@/app/organizations/[organizationid]/_partials/charges";

interface BorderlessTableProps {
  data: Charge[];
  columns: ColumnDef<Charge, any>[];
  title?: any;
  isLoading?: boolean;
  setOpen?: () => void;
}

export default function BorderlessTable({
  data,
  columns,
  title,
  isLoading,
  setOpen,
}: BorderlessTableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full">
      <div className="flex items-center mb-6">
        {title}
        <div className="flex-grow"></div>
        <Button onClick={setOpen} className="bg-primary rounded-[15px] px-6">
          Add Charge
        </Button>
      </div>

      <div className="w-[75%] overflow-x-auto">
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="text-left">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="pb-3 font-medium text-gray-500 text-sm"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          {isLoading ? (
            [...Array(5)].map((_, index) => (
              <tr key={index} className="animate-pulse">
                {table.getAllColumns().map((column) => (
                  <td
                    key={column.id}
                    className="py-4 text-sm border-4 border-white bg-gray-200 rounded-md h-4 w-full"
                  ></td>
                ))}
              </tr>
            ))
          ) : (
            <tbody>
              {table.getRowModel()?.rows?.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="py-4 text-sm">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}{" "}
        </table>
      </div>
    </div>
  );
}
