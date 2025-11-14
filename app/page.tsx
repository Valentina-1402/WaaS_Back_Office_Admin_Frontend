"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import routesPath from "@/utils/routes";
import { Oval } from "react-loader-spinner";

const { DASHBOARD_ROUTE, ORGANIZATIONS_ROUTE } = routesPath;
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push(ORGANIZATIONS_ROUTE);
  }, [router]);

  return (
    <main className="min-h-screen p-8 bg-background flex items-center justify-center">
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
    </main>
  );
}
