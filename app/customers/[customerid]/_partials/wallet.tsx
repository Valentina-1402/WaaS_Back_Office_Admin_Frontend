import OrganizationOverviewDetails from "@/app/organizations/_components/organization-overview-details";
import { BalanceCard } from "@/components/cards/balance-card";
import OverviewGrid from "@/components/overview-grid";
import { useCustomerWallets } from "@/hooks/use-wallet";
import { formatNumber } from "@/utils/helpers";
import moment from "moment";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { SetStateAction, useState } from "react";
import { PiWalletDuotone } from "react-icons/pi";
import { Oval } from "react-loader-spinner";

const Wallet = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const router = useRouter();
  const segments = pathname.split("/");
  const customerId = segments[2]; // Extract the ID

  const { customerWallets, isLoading, error } = useCustomerWallets({
    customerId,
  });

  return (
    <div>
      <div className="mt-10">
        <div className="flex items-center gap-x-2 mb-3">
          <PiWalletDuotone size={22} color="hsl(var(--primary))" />
          <h3 className="text-base">All Wallets</h3>
        </div>
        <div className="">
          {isLoading ? (
            <div className="w-full p-8 bg-background flex items-center justify-center">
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
          ) : customerWallets?.data?.length > 0 ? (
            <div className="grid grid-cols-3 gap-8 items-stretch justify-between mt-2">
              {customerWallets?.data?.map(
                (item: {
                  tierLevel: string;
                  incomeToday: number;
                  balance: number;
                  currency: any;
                  id: React.Key | null | undefined;
                }) => (
                  <BalanceCard
                    key={item?.id}
                    title={`${item?.currency} Balance`}
                    amount={formatNumber(item?.balance)}
                    incomeToday={formatNumber(item?.incomeToday)}
                    tierLevel={`Tier ${item?.tierLevel}`}
                    detailsText="View Wallet"
                    isActionable={false}
                    currency={item?.currency.toLowerCase()}
                  />
                )
              )}
            </div>
          ) : (
            <div className="w-full p-8 bg-background flex items-center justify-center">
              No wallet found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
