"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { Fragment, useEffect } from "react";
import RouteGuard from "@/components/route-guard";
import { TransactionTabsEnum } from "@/enums/transactions.enum";

const Transactions = () => {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname === "/reconciliation") {
      router.replace(`/reconciliation/${TransactionTabsEnum.INFLOW}`);
    }
  }, [pathname, router]);

  return (
    <RouteGuard>
      <Fragment />
    </RouteGuard>
  );
};

export default Transactions;
