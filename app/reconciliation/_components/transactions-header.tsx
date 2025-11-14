"use client";

import DashboardBanner from "@/components/dashboard-banner";
import React, { SetStateAction } from "react";
import { CustomTab } from "@/components/tab/custom-tab";
import { usePathname, useRouter } from "next/navigation";
import { TransactionTabsEnum } from "@/enums/transactions.enum";
import useQueryParams from "@/hooks/useQueryParams";
import { format } from "date-fns";

const TransactionsHeader = () => {
  const router = useRouter();
  const { getQueryParam } = useQueryParams();

  const date = getQueryParam("date") || format(new Date(), "yyyy-MM-dd");

  const pathname = usePathname();

  const onTabChange = (value: SetStateAction<string>) => {
    router.replace(`/reconciliation/${value}`);
  };

  const tab = pathname?.includes("inflow")
    ? TransactionTabsEnum.INFLOW
    : pathname?.includes("payout")
    ? TransactionTabsEnum.PAYOUT
    : pathname?.includes("debit-card")
    ? TransactionTabsEnum.DEBIT_CARD
    : TransactionTabsEnum.INFLOW;

  return (
    <div>
      <DashboardBanner
        headingText={"Reconciliation"}
        helperText={format(date, "yyyy-MM-dd")}
      />
      <div className="px-4 md:px-10 my-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CustomTab
            tabs={[
              {
                id: 1,
                label: "Inflow",
                value: "inflow",
              },
              {
                id: 2,
                label: "Payout",
                value: "payout",
              },
              {
                id: 3,
                label: "Debit Card Transactions",
                value: "debit-card",
              },
            ]}
            onTabChange={onTabChange}
            tab={tab}
            // onClick={(item: any) => setQuery(item)}
            className="w-full grid-cols-3"
          />
        </div>
      </div>
    </div>
  );
};

export default TransactionsHeader;
