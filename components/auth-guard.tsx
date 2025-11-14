"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/auth";
import routesPath from "@/utils/routes";
const { SIGNIN_ROUTE, WELCOME_PAGE } = routesPath;

const publicPaths = ["/login", "/verify"];

export function AuthGuard({ children }: any) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // console.log(!isAuthenticated && !publicPaths.includes(pathname));
    if (!isAuthenticated && !publicPaths.includes(pathname)) {
      router.push(SIGNIN_ROUTE);
    } else if (isAuthenticated && publicPaths.includes(pathname)) {
      router.push(WELCOME_PAGE);
    }
  }, [isAuthenticated, pathname, router]);

  return <>{children}</>;
}
