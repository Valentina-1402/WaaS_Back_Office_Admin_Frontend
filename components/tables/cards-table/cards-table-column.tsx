"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { ResendInviteModal } from "@/components/modal/resend-invite-modal";
import { useState } from "react";

export interface CardsData {
  id: string;
  organization: string;
  noOfCards: string;
  dateInvited: string;
  dateJoined: string;
  status: string;
  organizationId?: string;
}

export const getCardsTableColumns = (
  onResendInvite?: (organization: CardsData) => void
): ColumnDef<CardsData>[] => [
  {
    accessorKey: "id",
    header: "Organisation ID",
    cell: ({ row }) => {
      const id = row.getValue("id") as string;
      return <div className="font-medium text-sm text-foreground">{id}</div>;
    },
  },
  {
    accessorKey: "organization",
    header: "Organisation",
    cell: ({ row }) => {
      const organization = row.getValue("organization") as string;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-gray-200 text-gray-600 text-xs font-medium">
              {organization.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium text-sm text-foreground">
            {organization}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const date = row.getValue("date") as string;
      return <div className="text-sm text-muted-foreground">{date}</div>;
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const organization = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-transparent"
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="rounded-[10px] border-none"
          >
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <Link href={`/cards/${organization.organizationId}`}>
              <DropdownMenuItem className="rounded-[8px] cursor-pointer text-sm">
                View Organization Cards
              </DropdownMenuItem>
            </Link>
            <DropdownMenuItem
              className="rounded-[8px] cursor-pointer text-sm"
              onClick={() => onResendInvite?.(organization)}
            >
              Resend Invitation
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
