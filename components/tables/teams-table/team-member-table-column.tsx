"use client";
import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { TfiMore } from "react-icons/tfi";
import { FaCircle } from "react-icons/fa6";
import { DropdownComponent } from "@/components/dropdown/dropdown-component";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  toPascalCase,
  getRoleColor,
  getPermissionColors,
  parsePermissions,
} from "@/utils/helpers";
import Link from "next/link";

// Helper function to check if a role is SuperAdmin or Admin
const isAdminRole = (role: string): boolean => {
  if (!role) return false;
  const roleLower = role.toLowerCase();
  return (
    roleLower === "superadmin" ||
    roleLower === "admin" ||
    roleLower.includes("super admin") ||
    roleLower.includes("admin")
  );
};

// Helper function to check if current user can deactivate target user
const canDeactivateUser = (currentUserRole: string, targetUserRole: string): boolean => {
  // If target user is not an admin role, anyone can deactivate them
  if (!isAdminRole(targetUserRole)) {
    return true;
  }
  
  // If target user is an admin role, only super admin can deactivate them
  const currentRoleLower = currentUserRole?.toLowerCase();
  const targetRoleLower = targetUserRole?.toLowerCase();
  
  // Super admin cannot deactivate other super admins
  if (targetRoleLower === "superadmin" || targetRoleLower?.includes("super admin")) {
    return false;
  }
  
  // Only super admin can deactivate admin users
  return currentRoleLower === "superadmin" || currentRoleLower?.includes("super admin");
};

export function getTeamMemberColumns({
  setIsModalOpen,
  setSelected,
  currentUserRole,
}: {
  setIsModalOpen: (open: boolean) => void;
  setSelected: (selected: any) => void;
  currentUserRole: string;
}): ColumnDef<any>[] {
  return [
    {
      accessorKey: "firstName",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">User</p>
      ),
      cell: ({ row }: any) => (
        <div className="flex gap-x-2">
          <FaCircle size={40} color="#725AC1" />
          <div>
            <p className="p-0 text-sm text-primary-text font-semibold">
              {row.original.firstName} {row.original.lastName}
            </p>
            <p className="p-0 text-xs text-primary-text">
              {row.original.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "role",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Role</p>
      ),
      cell: ({ row }: any) =>
        // <div className="flex items-center gap-x-2">
        //   <p className="p-0 text-xs text-primary-text">{row.original.role}</p>
        // </div>

        {
          const role = row.getValue("role") as string;
          const label =
            role === "superAdmin"
              ? "Super Admin"
              : role.charAt(0).toUpperCase() + role.slice(1);

          return (
            <span
              className="text-white text-xs font-medium px-3 py-1 rounded-full inline-block"
              style={{
                backgroundColor: getRoleColor(role),
              }}
            >
              {label}
            </span>
          );
        },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "permissions",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Permissions</p>
      ),
      cell: ({ row }) => {
        const permissions = parsePermissions(row.original.permissions);

        return (
          <div className="flex items-center gap-1 flex-wrap">
            {permissions.map((permission: string, index: number) => {
              const colors = getPermissionColors(permission);
              return (
                <span
                  key={index}
                  className={`text-xs font-medium px-2 py-1 rounded-full inline-block`}
                  style={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                  }}
                >
                  {permission}
                </span>
              );
            })}
          </div>
        );
      },
    },
    {
      accessorKey: "lastLogin",
      header: ({ column }: any) => (
        <p className="text-primary-text text-sm font-semibold">Last Login</p>
      ),
      cell: ({ row }: any) => (
        <p className="p-0 text-sm text-primary-text">
          {row.original.lastLogin}
        </p>
      ),
    },
    {
      accessorKey: "isActive",
      header: ({ column }) => (
        <p className="text-primary-text text-sm font-semibold">Status</p>
      ),
      cell: ({ row }: any) => (
        <p
          className={`p-0 text-sm text-primary-text px-2 py-1 rounded-[10px] text-center font-medium ${
            row.original.isActive
              ? "bg-[#EBF8EB] text-green-500"
              : "bg-[#EDEEF1]"
          }`}
        >
          {row.original.isActive ? "Active" : "Inactive"}
        </p>
      ),
    },

    {
      id: "dropdown",
      size: 100,
      cell: ({ row }: any) => {
        const canDeactivate = canDeactivateUser(currentUserRole, row.original.role);
        
        return (
          <div className="pl-4">
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger>
                <TfiMore size={18} className="cursor-pointer" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className={"w-50 shadow rounded-[10px] border-gray-200 p-[5px]"}
              >
                <DropdownMenuGroup className="grid">
                  <h4 className="px-[22px] text-sm font-semibold border-b border-gray-200 pt-3 pb-2 mb-2">
                    Actions
                  </h4>
                  <Link href={`teams-management/${row.original.id}`}>
                    <DropdownMenuItem className="flex py-2 gap-x-3 cursor-pointer focus:bg-[#EDEEF1] rounded-[15px] text-primary-text">
                      View User
                    </DropdownMenuItem>
                  </Link>
                  {/* <DropdownMenuItem className="flex py-2 gap-x-3 cursor-pointer focus:bg-[#EDEEF1] rounded-[15px] p-3 text-primary-text">
                    Edit Role and Permissions
                  </DropdownMenuItem> */}
                  <DropdownMenuItem
                    className={`flex py-2 gap-x-3 rounded-[15px] p-3 text-primary-text ${
                      !canDeactivate
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer focus:bg-[#EDEEF1]"
                    }`}
                    onClick={() => {
                      if (canDeactivate) {
                        setIsModalOpen(true);
                        setSelected(row.original);
                      }
                    }}
                  >
                    {row.original.isActive
                      ? "Deactivate User"
                      : "Reactivate User"}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
  ];
}
