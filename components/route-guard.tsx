"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { usePermissions } from "@/hooks/use-permissions";
import { useAuthStore } from "@/lib/auth";
import { Oval } from "react-loader-spinner";
import routesPath from "@/utils/routes";
import NoAccessPage from "./no-access-page";

const { SIGNIN_ROUTE } = routesPath;

interface RouteGuardProps {
  children: React.ReactNode;
  showLayout?: boolean;
}

// Map URL paths to module permissions
const PATH_TO_MODULE_MAP: Record<string, string> = {
  "/organisations": "organisations",
  "/organizations/": "organizations",
  "/transactions": "transactions",
  "/transactions/": "transactions",
  "/wallets": "wallets",
  "/wallets/": "wallets",
  "/charges": "charges",
  "/charges/": "charges",
  "/cashback": "cashback",
  "/cashback/": "cashback",
  "/teams-management": "teams-management",
  "/teams-management/": "teams-management",
  "/customers": "customers",
  "/customers/": "customers",
  "/dashboard": "dashboard",
  "/dashboard/": "dashboard",
};

// Helper function to get module from pathname
const getModuleFromPath = (pathname: string): string | null => {
  // Check exact matches first
  if (PATH_TO_MODULE_MAP[pathname]) {
    return PATH_TO_MODULE_MAP[pathname];
  }

  // Check if pathname starts with any of our module paths
  for (const [path, module] of Object.entries(PATH_TO_MODULE_MAP)) {
    if (pathname.startsWith(path)) {
      return module;
    }
  }

  return null;
};

export default function RouteGuard({
  children,
  showLayout = true,
}: RouteGuardProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    canAccessModule,
    user,
    isLoading: isLoadingPermissions,
  } = usePermissions();
  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [currentModule, setCurrentModule] = useState<string | null>(null);

  useEffect(() => {
    // Don't check access until user data is loaded
    if (!user || !user.data) {
      return;
    }

    const checkAccess = () => {
      // Get the module from the current path
      const currentModuleName = getModuleFromPath(pathname);
      setCurrentModule(currentModuleName);

      if (!currentModuleName) {
        // If no module mapping found, allow access (could be dynamic routes)
        setHasAccess(true);
        setIsLoading(false);
        return;
      }

      // Check if user has access to this module
      const access = canAccessModule(currentModuleName as any);
      setHasAccess(access);
      setIsLoading(false);

      if (!access) {
        console.warn(
          `Access denied: User attempted to access ${currentModuleName} without permission`
        );
      }
    };

    // Check access immediately when user data is available
    checkAccess();
  }, [canAccessModule, pathname, user]);

  // If not authenticated, don't show anything (let auth flow handle it)
  if (!isAuthenticated) {
    return null;
  }

  // Show loading while waiting for user data or checking permissions
  if (isLoading || isLoadingPermissions || !user || !user.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Oval
          height={60}
          width={60}
          color={"hsl(var(--primary))"}
          wrapperStyle={{}}
          visible={true}
          ariaLabel="oval-loading"
          secondaryColor={"hsl(var(--muted-foreground))"}
          strokeWidth={2}
          strokeWidthSecondary={2}
        />
      </div>
    );
  }

  if (!hasAccess) {
    // Show no access page without layout (sidebar/header)
    return (
      <NoAccessPage
        moduleName={currentModule || "this module"}
        showBackButton={true}
      />
    );
  }

  // If showLayout is false, render children without layout
  if (!showLayout) {
    return <>{children}</>;
  }

  // Otherwise render children normally (with layout)
  return <>{children}</>;
}
