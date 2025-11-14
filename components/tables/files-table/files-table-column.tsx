"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";

export function getFilesColumns({
  moreDropdownMenu,
  setDropdownItem,
}: any): ColumnDef<any>[] {
  return [
    {
      accessorKey: "fileName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">File Name</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-4">
          <svg
            width="53"
            height="54"
            viewBox="0 0 53 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="0.5"
              y="0.5"
              width="52"
              height="53"
              rx="14.5"
              stroke="#B1ABA0"
            />
            <path
              opacity="0.2"
              d="M30.621 25.1839L32.4374 27.0003L26.0265 33.4018C25.3213 34.0956 24.3705 34.4827 23.3812 34.4787C22.392 34.4746 21.4444 34.0799 20.7448 33.3803C20.0453 32.6808 19.6505 31.7332 19.6465 30.744C19.6425 29.7547 20.0295 28.8039 20.7233 28.0987L28.4819 20.2323C28.9508 19.7634 29.5868 19.5 30.2499 19.5C30.913 19.5 31.549 19.7634 32.0179 20.2323C32.4868 20.7012 32.7502 21.3372 32.7502 22.0003C32.7502 22.6634 32.4868 23.2994 32.0179 23.7683L30.621 25.1839Z"
              fill="#725AC1"
            />
            <path
              d="M32.8794 26.5581C32.9375 26.6161 32.9836 26.685 33.0151 26.7609C33.0465 26.8368 33.0627 26.9181 33.0627 27.0002C33.0627 27.0824 33.0465 27.1637 33.0151 27.2396C32.9836 27.3155 32.9375 27.3844 32.8794 27.4424L26.4692 33.8487C25.6486 34.6692 24.5357 35.1301 23.3752 35.13C22.2148 35.13 21.1019 34.6689 20.2814 33.8483C19.4608 33.0277 18.9999 31.9147 19 30.7543C19.0001 29.5938 19.4611 28.4809 20.2817 27.6604L28.0364 19.7916C28.6223 19.2052 29.4171 18.8754 30.2461 18.875C31.0751 18.8746 31.8703 19.2034 32.4567 19.7893C33.0432 20.3752 33.373 21.17 33.3734 21.999C33.3738 22.8279 33.045 23.6231 32.4591 24.2096L24.7028 32.0784C24.3506 32.4306 23.8729 32.6285 23.3747 32.6285C22.8766 32.6285 22.3988 32.4306 22.0466 32.0784C21.6944 31.7261 21.4965 31.2484 21.4965 30.7502C21.4965 30.2521 21.6944 29.7744 22.0466 29.4221L28.5544 22.8112C28.6114 22.7504 28.68 22.7016 28.7562 22.6677C28.8323 22.6338 28.9145 22.6154 28.9978 22.6137C29.0811 22.6121 29.164 22.6271 29.2414 22.6579C29.3189 22.6887 29.3894 22.7347 29.4488 22.7932C29.5082 22.8516 29.5553 22.9214 29.5874 22.9984C29.6194 23.0753 29.6357 23.1579 29.6354 23.2413C29.635 23.3246 29.618 23.4071 29.5853 23.4837C29.5526 23.5604 29.5049 23.6298 29.445 23.6877L22.9364 30.3057C22.8782 30.3635 22.8318 30.4322 22.8001 30.508C22.7684 30.5837 22.7519 30.6649 22.7516 30.747C22.7513 30.8291 22.7671 30.9104 22.7982 30.9864C22.8293 31.0623 22.8751 31.1314 22.9329 31.1897C22.9907 31.248 23.0595 31.2943 23.1352 31.326C23.2109 31.3577 23.2921 31.3742 23.3742 31.3745C23.4563 31.3749 23.5376 31.359 23.6136 31.3279C23.6895 31.2968 23.7586 31.251 23.8169 31.1932L31.5724 23.3284C31.9246 22.9769 32.1228 22.4998 32.1233 22.0022C32.1238 21.5045 31.9266 21.0271 31.5751 20.6749C31.2236 20.3226 30.7465 20.1244 30.2489 20.1239C29.7513 20.1234 29.2738 20.3206 28.9216 20.6721L21.1685 28.5377C20.878 28.8277 20.6475 29.1721 20.4902 29.5511C20.3328 29.9302 20.2516 30.3365 20.2513 30.747C20.251 31.1574 20.3315 31.5639 20.4883 31.9432C20.645 32.3225 20.875 32.6672 21.165 32.9577C21.4549 33.2481 21.7993 33.4786 22.1784 33.636C22.5574 33.7933 22.9638 33.8745 23.3742 33.8748C23.7846 33.8751 24.1911 33.7946 24.5704 33.6379C24.9497 33.4811 25.2944 33.2512 25.5849 32.9612L31.9958 26.5549C32.1134 26.4382 32.2726 26.373 32.4383 26.3736C32.6039 26.3742 32.7626 26.4405 32.8794 26.5581Z"
              fill="#725AC1"
            />
          </svg>

          <p className="p-0 text-sm text-primary-text">
            {row.getValue("fileName")?.name}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Type</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex items-center gap-x-2">
          <p className="text-primary-text text-xs">{row.getValue("type")}</p>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "uploadedBy",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Uploaded by</p>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-x-2">
          <p className="p-0 text-sm text-primary-text">
            {row.getValue("uploadedBy")}
          </p>
        </div>
      ),
    },

    {
      accessorKey: "dateUploaded",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Date uploaded</p>
      ),
      cell: ({ row }) => (
        <p className="p-0 text-sm text-primary-text">
          {row.getValue("dateUploaded")}
        </p>
      ),
    },

    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) => (
        <div className="pl-4">
          <DropdownComponent
            icon={<TfiMore size={18} className="cursor-pointer" />}
            dropdownItems={moreDropdownMenu}
            selectedItem={{
              id: row.getValue("fileName").name,
              url: row.getValue("fileName").url,
              name: row.getValue("fileName").name,
            }}
            contentClass="rounded-[10px] border-gray-200 p-[5px]"
            dropdownClass="focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text"
            headerTitle="Actions"
            triggerClass="p-0 shadow-none bg-transparent hover:bg-transparent border-none focus:border-none"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
