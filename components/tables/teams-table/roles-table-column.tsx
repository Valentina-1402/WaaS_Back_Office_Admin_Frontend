import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function getRolesTableColumns(
  setOpenAddRoleModal: any,
  setSelectedRole: any
) {
  return [
    {
      accessorKey: "role",
      header: () => (
        <span className="text-primary-text text-sm font-semibold">Role</span>
      ),
      cell: ({ row }: any) => (
        <span className="text-sm font-medium text-primary-text">
          {row.original.role}
        </span>
      ),
    },
    {
      accessorKey: "assignedTo",
      header: () => (
        <span className="text-primary-text text-sm font-semibold">
          Assigned to
        </span>
      ),
      cell: ({ row }: any) => (
        <div className="flex -space-x-2">
          {row.original.assignedTo && row.original.assignedTo.length > 0 ? (
            row.original.assignedTo.map((member: any) => (
              <Avatar
                key={member.id}
                className="w-8 h-8 border-2 border-white bg-[#F5F7FB]"
              >
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback className="bg-red-200 text-xs">
                  {member.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">-----</span>
          )}
        </div>
      ),
    },
    {
      accessorKey: "lastUpdate",
      header: () => (
        <span className="text-primary-text text-sm font-semibold">
          Last Update
        </span>
      ),
      cell: ({ row }: any) =>
        row.original.lastUpdate ? (
          <span className="text-xs">{row.original.lastUpdate}</span>
        ) : (
          <span className="text-xs text-muted-foreground">-----</span>
        ),
    },
    {
      accessorKey: "editRole",
      header: () => (
        <span className="text-primary-text text-sm font-semibold">
          Edit Role
        </span>
      ),
      cell: ({ row }: any) =>
        row.original.canEdit ? (
          <Button
            variant="ghost"
            className="underline text-primary-text px-0 h-auto min-h-0 hover:bg-transparent"
            onClick={() => {
              setOpenAddRoleModal(true);
              setSelectedRole(row.original);
            }}
          >
            Manage Role
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground">-----</span>
        ),
    },
  ];
}
