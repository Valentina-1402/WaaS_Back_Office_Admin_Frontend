import React from "react";
import { usePermissions } from "@/hooks/use-permissions";
import { Module } from "@/utils/permissions";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
  requiredModule?: Module;
  requiredAction?: "Read" | "Edit";
  fallback?: React.ReactNode;
  showIfNoPermission?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredPermission,
  requiredModule,
  requiredAction = "Read",
  fallback = null,
  showIfNoPermission = false,
}) => {
  const { hasPermission, hasModulePermission } = usePermissions();

  const hasAccess = () => {
    // If specific permission is required
    if (requiredPermission) {
      return hasPermission(requiredPermission);
    }

    // If module and action are required
    if (requiredModule) {
      return hasModulePermission(requiredModule, requiredAction);
    }

    // If no requirements specified, allow access
    return true;
  };

  const shouldShow = hasAccess();

  // If showIfNoPermission is true, show when user doesn't have permission
  if (showIfNoPermission) {
    return shouldShow ? fallback : <>{children}</>;
  }

  // Normal behavior: show when user has permission
  return shouldShow ? <>{children}</> : <>{fallback}</>;
};

// Convenience components for common permission checks
export const RequireRead: React.FC<
  Omit<ProtectedRouteProps, "requiredAction">
> = ({ requiredModule, ...props }) => (
  <ProtectedRoute
    requiredModule={requiredModule}
    requiredAction="Read"
    {...props}
  />
);

export const RequireEdit: React.FC<
  Omit<ProtectedRouteProps, "requiredAction">
> = ({ requiredModule, ...props }) => (
  <ProtectedRoute
    requiredModule={requiredModule}
    requiredAction="Edit"
    {...props}
  />
);

export const RequireSuperAdmin: React.FC<
  Omit<
    ProtectedRouteProps,
    "requiredPermission" | "requiredModule" | "requiredAction"
  >
> = ({ children, fallback }) => {
  const { isSuperAdmin } = usePermissions();
  return isSuperAdmin ? <>{children}</> : <>{fallback}</>;
};

export const RequireAdmin: React.FC<
  Omit<
    ProtectedRouteProps,
    "requiredPermission" | "requiredModule" | "requiredAction"
  >
> = ({ children, fallback }) => {
  const { isAdmin, isSuperAdmin } = usePermissions();
  return isAdmin || isSuperAdmin ? <>{children}</> : <>{fallback}</>;
};
