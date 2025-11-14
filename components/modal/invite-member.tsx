"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "../ui/input";
import { Controller, useForm } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";

import { CustomSelect } from "../custom-inputs/custom-select";
import { useRoles } from "@/hooks/use-roles";
import { inviteUsersSchema } from "@/utils/schema/users-schema";
import { useInviteMember } from "@/hooks/use-user";
import { Label } from "../ui/label";
import { PermissionItem } from "@/app/teams-management/_components/permission-item";
import { permission } from "process";

export interface Permission {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  accessLevel: "View Only" | "Edit" | "View and Edit";
}

interface InviteMemberModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  handleSave?: () => void;
  description?: string;
  refetchInvite?: any;
  confirmText?: string;
}

const defaultPermissions: Permission[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Access to View the Dashboard",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "wallets",
    name: "Wallets",
    description: "Access to View Customers",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "customers",
    name: "Customers",
    description: "Access to View Customers",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "transactions",
    name: "Transactions",
    description: "Access to View Transactions",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "organizations",
    name: "Organizations",
    description: "Access to View Organisations",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "teams-management",
    name: "Team Management",
    description: "Access to View Team Management",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "organisation-short-name",
    name: "Organisation Short Name",
    description: "Access to View Organisation Short Name",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "charges",
    name: "Charges",
    description: "Access to View Charges",
    enabled: true,
    accessLevel: "View Only",
  },
  {
    id: "payouts",
    name: "Payouts",
    description: "Access to View Payouts",
    enabled: true,
    accessLevel: "View Only",
  },
];

export default function InviteMemberModal({
  open,
  onOpenChange,
  onConfirm,
  handleSave,
  refetchInvite,
  title = "",
}: InviteMemberModalProps) {
  const { roles, isLoading, error } = useRoles({});

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    resolver: useYupValidationResolver(inviteUsersSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      roleId: "",
      firstName: "",
      lastName: "",
    },
  });

  const {
    inviteMember,
    isLoading: isLoadingMember,
    isSuccess: isSuccessMember,
  } = useInviteMember();

  const mappedRoleData = roles?.data?.data?.map(
    ({ id, name }: { id: string; name: string; description: string }) => ({
      value: id,
      label: name,
    })
  );

  // Watch the selected role to display description
  const selectedRoleId = watch("roleId");
  const selectedRole = roles?.data?.data?.find((role: { id: any; }) => role.id === selectedRoleId);

  const handleInviteUser = (data: {
    email: string;
    roleId: string;
    firstName: string;
    lastName: string;
  }) => {
    const submitData = {
      roleId: data.roleId || undefined,
      email: data.email || undefined,
      lastName: data.lastName || undefined,
      firstName: data.firstName || undefined,
    };
    inviteMember(submitData);
  };

  useEffect(() => {
    if (isSuccessMember) {
      onOpenChange(false);
      reset();
    }
  }, [isSuccessMember]);
  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleInviteUser)} className="">
            <DialogHeader className="px-9 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium text-primary">
                {title}
              </DialogTitle>
            </DialogHeader>
            <div className="px-6 mb-4">
              <div className="grid grid-cols-2 gap-x-7 gap-y-3">
                <Input
                  {...register("firstName")}
                  name="firstName"
                  label="First Name"
                  error={errors.firstName?.message}
                  placeholder="Enter First name"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                />
                <Input
                  {...register("lastName")}
                  name="lastName"
                  label="Last Name"
                  error={errors.lastName?.message}
                  placeholder="Enter Last name"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                />
              </div>
              <div className="mt-1 grid grid-cols-2 gap-x-7 gap-y-3">
                <Input
                  {...register("email")}
                  name="email"
                  label="Email Address"
                  error={errors.email?.message}
                  placeholder="Enter email address"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                />
                <div className="mt-1">
                  <Controller
                    name="roleId"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <div>
                        <label
                          htmlFor="roleId"
                          className="text-muted-foreground text-sm font-medium"
                        >
                          Member role
                        </label>

                        <CustomSelect
                          options={mappedRoleData}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select role"
                          triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-1 hover:bg-transparent"
                          contentClassName="rounded-[8px] z-[9999]"
                          error={errors.roleId?.message}
                        />
                      </div>
                    )}
                  />
                </div>
              </div>
              
              {/* Role Description Section */}
              {selectedRole && (
                <div className="mt-4 p-4 bg-gray-50 rounded-[10px]">
                  <div className="font-semibold text-sm text-primary-text mb-1">
                    Role: {selectedRole.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {selectedRole.description || "Limited access to all modules with no restrictions."}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => {
                  onOpenChange(false);
                  reset();
                }}
              >
                Cancel & close
              </Button>
              <Button
                type="submit"
                className="rounded-[15px] bg-primary"
                disabled={!isValid || isSubmitting}
                loading={isLoadingMember}
                loadingText="Continue"
              >
                Send Invite
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
