"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import routesPath from "@/utils/routes";
import { Oval } from "react-loader-spinner";

const { SIGNIN_ROUTE } = routesPath;

export default function Authenticated(Component: any) {
  return function AuthenticatedWrapper(props: any) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
      null
    );

    useEffect(() => {
      if (typeof window !== "undefined") {
        const authStorage = JSON.parse(
          localStorage.getItem("auth-storage") || "{}"
        );

        if (!authStorage?.state?.accessToken) {
          router.push(`/${SIGNIN_ROUTE}`);
        } else {
          setIsAuthenticated(true);
        }
      }
    }, [router]);

    if (isAuthenticated === null) {
      return (
        <div className="min-h-screen p-8 bg-background flex items-center justify-center">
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

    if (!isAuthenticated) {
      return null;
    }

    return <Component {...props} />;
  };
}
