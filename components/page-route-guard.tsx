"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePermissions } from "@/hooks/use-permissions";
import { Module, Action } from "@/utils/permissions";
import { useAuthStore } from "@/lib/auth";
import { Oval } from "react-loader-spinner";
import routesPath from "@/utils/routes";

const { SIGNIN_ROUTE } = routesPath;

interface PageRouteGuardProps {
  children: React.ReactNode;
  requiredModule: Module;
  requiredAction?: Action;
  moduleDisplayName?: string;
}

export default function PageRouteGuard({
  children,
  requiredModule,
  requiredAction = "Read",
  moduleDisplayName,
}: PageRouteGuardProps) {
  const router = useRouter();
  const {
    hasModulePermission,
    user,
    isLoading: isLoadingPermissions,
  } = usePermissions();
  const { logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    // Don't check access until user data is loaded
    if (!user || !user.data) {
      return;
    }

    const checkAccess = () => {
      const access = hasModulePermission(requiredModule, requiredAction);
      setHasAccess(access);
      setIsLoading(false);

      // If no access, log out the user
      if (!access) {
        const displayName =
          moduleDisplayName ||
          requiredModule.charAt(0).toUpperCase() + requiredModule.slice(1);
        console.warn(
          `Access denied: User attempted to access ${displayName} without permission`
        );
        logout();
        router.push(`/${SIGNIN_ROUTE}`);
      }
    };

    // Check access immediately when user data is available
    checkAccess();
  }, [
    requiredModule,
    requiredAction,
    hasModulePermission,
    logout,
    router,
    moduleDisplayName,
    user,
  ]);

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
    // Don't render anything while logging out
    return null;
  }

  return <>{children}</>;
}
