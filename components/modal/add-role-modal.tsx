import { useEffect, useMemo, useState } from "react";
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
import { Label } from "../ui/label";
import { PermissionItem } from "@/app/teams-management/_components/permission-item";
import {
  useAddRole,
  useEditRole,
  usePermissions,
  useRoleById,
} from "@/hooks/use-roles";
import { Dictionary } from "@/types/dictionary";
import { toast } from "sonner";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import { addRoleSchema } from "@/utils/schema/users-schema";
import { parseApiError } from "@/utils/helpers";

export interface Permission {
  id: string;
  name: string;
  originalName: string;
  description: string;
  permissionId: string;
  enabled: boolean;
  accessLevel: "View Only" | "Edit" | "View and Edit";
}

interface AddRoleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  confirmText?: string;
  isEdit?: boolean;
  selectedRole?: Dictionary;
}

export default function AddRoleModal({
  open,
  onOpenChange,
  onConfirm,
  title = "Add Role",
  confirmText = "Add Role",
  isEdit,
  selectedRole,
}: AddRoleModalProps) {
  const {
    role,
    isLoading: isLoadingRole,
    error: roleError,
  } = useRoleById(selectedRole?.id ?? "");

  const {
    permissions,
    isLoading: isLoadingPermissions,
    error: permissionsError,
  } = usePermissions();

  const {
    addRole,
    isLoading: isLoadingAddRole,
    isError: isErrorAddRole,
  } = useAddRole();

  const {
    editRole,
    isLoading: isLoadingEditRole,
    isError: isErrorEditRole,
  } = useEditRole();

  const roleData = role?.data;

  const getAccessLevel = (
    permissionName: string
  ): "View Only" | "Edit" | "View and Edit" => {
    const lastPart = permissionName.split(".").pop()?.toLowerCase();

    if (lastPart === "read") return "View Only";
    if (lastPart === "write") return "Edit";
    return "View Only"; // default fallback
  };

  const mappedPermissions = useMemo(
    () =>
      permissions?.data?.data
        ? permissions?.data?.data?.map((item: Permission) => {
            const formattedPermissionName = item.name
              ? item.name.trim().split(".")[0].toLowerCase()
              : "";
            return {
              id: formattedPermissionName,
              name: formattedPermissionName,
              originalName: item?.name,
              permissionId: item?.id,
              description:
                getAccessLevel(item?.name) === "Edit"
                  ? `"Access to Edit" ${formattedPermissionName}`
                  : getAccessLevel(item?.name) === "View Only"
                  ? `Access to View ${formattedPermissionName}`
                  : `Access to View and Edit ${formattedPermissionName}`,
              enabled: false,
              accessLevel: getAccessLevel(item?.name),
            };
          })
        : [],
    [permissions?.data?.data]
  );

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    mode: "onChange",
    resolver: useYupValidationResolver(addRoleSchema),

    defaultValues: {
      name: "",
      description: "",
      permissions: mappedPermissions.map(
        (p: {
          id: any;
          permissionId: any;
          originalName: any;
          enabled: any;
          accessLevel: any;
        }) => ({
          id: p.id,
          permissionId: p.permissionId,
          originalName: p.originalName,
          enabled: p.enabled,
          accessLevel: p.accessLevel,
        })
      ),
    },
  });

  useEffect(() => {
    if (!roleData) {
      reset({
        name: "",
        description: "",
        permissions: mappedPermissions.map(
          (p: {
            id: any;
            permissionId: any;
            originalName: any;
            enabled: any;
            accessLevel: any;
          }) => ({
            id: p.id,
            permissionId: p.permissionId,
            originalName: p.originalName,
            enabled: p.enabled,
            accessLevel: p.accessLevel,
          })
        ),
      });
    } else {
      // Split the string into an array
      const enabledPermissionIds = roleData.permissions
        ? Array.from(
            new Set(
              roleData.permissions.split(",").map((p: string) => p.trim())
            )
          )
        : [];

      // Build form-compatible permissions array
      const transformedPermissions = mappedPermissions.map(
        (perm: { originalName: any }) => ({
          ...perm,
          enabled:
            roleData.permissions === "*"
              ? true
              : enabledPermissionIds.includes(perm.originalName),
        })
      );

      reset({
        name: roleData.name,
        description: roleData.description,
        permissions: transformedPermissions,
      });
    }
  }, [reset, roleData, mappedPermissions]);

  const handleAddRole = (data: any) => {
    const enabledPermissionIds = data.permissions
      .filter((perm: { enabled: boolean }) => perm.enabled)
      .map((perm: { originalName: string }) => perm.originalName);

    const submitData = {
      name: data?.name,
      description: data?.description,
      color: "",
      permissions: enabledPermissionIds,
    };
    if (roleData) {
      editRole(
        { id: roleData?.id, data: submitData },
        {
          onSuccess: (data) => {
            onOpenChange(false);
            reset();
          },
          onError: (error) => {
            const errorMessage = parseApiError(error);
            toast.error(errorMessage.messages.join(", "));
          },
        }
      );
    } else {
      addRole(submitData, {
        onSuccess: (data) => {
          onOpenChange(false);
          reset();
        },
        onError: (error) => {
          const errorMessage = parseApiError(error);
          toast.error(errorMessage.messages.join(", "));
        },
      });
    }
  };

  const permissionsWatch = watch("permissions");
  const hasAtLeastOneEnabled = permissionsWatch.some(
    (perm: { enabled: boolean }) => perm.enabled
  );

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 h-[78%] overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleAddRole)}>
            <DialogHeader className="px-9 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium text-primary">
                {title}
              </DialogTitle>
            </DialogHeader>
            <div className="px-6 mb-4">
              <div className="grid grid-cols-2 gap-x-7 gap-y-3">
                <Input
                  {...register("name", { required: "Role name is required" })}
                  name="name"
                  label="Role Name"
                  error={errors.name?.message}
                  placeholder="Enter role name"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                />
                <Input
                  {...register("description")}
                  name="description"
                  label="Description"
                  error={errors.description?.message}
                  placeholder="Enter description"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                />
              </div>
              <div className="space-y-3 mt-2">
                <Label className="text-sm font-medium">Role Permissions</Label>
                <div className="space-y-1 h-56 overflow-y-scroll">
                  {mappedPermissions.map(
                    (permission: Permission, index: number) => (
                      <PermissionItem
                        key={permission.id}
                        permission={permission}
                        index={index}
                        control={control}
                      />
                    )
                  )}
                </div>
                {!hasAtLeastOneEnabled && (
                  <p className="text-sm text-red-500">
                    Permissions is required
                  </p>
                )}
              </div>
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
                disabled={!isValid || isLoadingAddRole || isLoadingEditRole}
                loading={isLoadingAddRole || isLoadingEditRole}
                loadingText="Submitting"
              >
                {confirmText}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
