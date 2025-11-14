import { useMemo } from "react";
import { useAuthStore } from "@/lib/auth";
import {
  hasPermission,
  hasModulePermission,
  hasAnyModulePermission,
  canAccessModule,
  canPerformAction,
  canEdit,
  canOnlyView,
  getUserRole,
  isSuperAdmin,
  isAdmin,
  isMember,
  getFilteredNavigation,
  Module,
  Action,
  NAVIGATION_PERMISSIONS,
} from "@/utils/permissions";
import { useGetLoggedInUser } from "./use-auth";

export const usePermissions = () => {
  const { user, isLoading: isLoadingUser } = useGetLoggedInUser();
  const userPermissions = useMemo(() => {
    const perms = user?.data?.permissions;
    if (typeof perms !== "string") return [];

    if (perms === "*") return ["*"];

    return perms.split(",").map((perm) => {
      const parts = perm.split(".");
      return `${parts[0].toLowerCase()}.${parts[parts.length - 1]}`;
    });
  }, [user?.data?.permissions]);

  const userRole = useMemo(() => {
    return user?.data?.role || "member";
  }, [user?.data?.role]);

  const hasPermissionCheck = (requiredPermission: string): boolean => {
    return hasPermission(userPermissions, requiredPermission);
  };

  const hasModulePermissionCheck = (
    module: Module,
    action: Action = "Read"
  ): boolean => {
    return hasModulePermission(userPermissions, module, action);
  };

  const hasAnyModulePermissionCheck = (modules: Module[]): boolean => {
    return hasAnyModulePermission(userPermissions, modules);
  };

  const canAccessModuleCheck = (
    module: keyof typeof NAVIGATION_PERMISSIONS
  ): boolean => {
    return canAccessModule(userPermissions, module);
  };

  const canPerformActionCheck = (
    module: Module,
    action: Action = "Read"
  ): boolean => {
    return canPerformAction(userPermissions, module, action);
  };

  const canEditCheck = (module: Module): boolean => {
    return canEdit(userPermissions, module);
  };

  const canOnlyViewCheck = (module: Module): boolean => {
    return canOnlyView(userPermissions, module);
  };

  const userRoleDisplay = useMemo(() => {
    return getUserRole(userRole);
  }, [userRole]);

  const isSuperAdminCheck = useMemo(() => {
    return isSuperAdmin(userRole);
  }, [userRole]);

  const isAdminCheck = useMemo(() => {
    return isAdmin(userRole);
  }, [userRole]);

  const isMemberCheck = useMemo(() => {
    return isMember(userRole);
  }, [userRole]);

  const filteredNavigation = useMemo(() => {
    return getFilteredNavigation(userPermissions);
  }, [userPermissions]);

  return {
    // Permission checking
    hasPermission: hasPermissionCheck,
    hasModulePermission: hasModulePermissionCheck,
    hasAnyModulePermission: hasAnyModulePermissionCheck,
    canAccessModule: canAccessModuleCheck,
    canPerformAction: canPerformActionCheck,
    canEdit: canEditCheck,
    canOnlyView: canOnlyViewCheck,

    // User role information
    userRole: userRoleDisplay,
    isSuperAdmin: isSuperAdminCheck,
    isAdmin: isAdminCheck,
    isMember: isMemberCheck,

    // Navigation
    filteredNavigation,

    // Raw data
    userPermissions,
    user,
    isLoading: isLoadingUser,
  };
};
