import React from "react";
import { formatNumber } from "@/utils/helpers";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";
import square_wallet from "@/app/assets/square_wallet.svg";
import square_phone from "@/app/assets/square_phone.svg";
import square_email from "@/app/assets/square_email.svg";
import square_location from "@/app/assets/square_location.svg";
import { BalanceCard } from "@/components/cards/balance-card";
import { AccountCard } from "@/components/cards/account-card";
import { InfoCard } from "@/components/cards/info-card";
import { BalanceCardTwo } from "@/components/cards/balance-card-two";
import Link from "next/link";

interface OrganizationDashboardProps {
  organization: any;
  organizationBalances: any;
  isLoading: boolean;
  organizationWallets: any;
  isLoadingWallets: boolean;
}

export default function OrganizationDashboard({
  organization,
  organizationBalances,
  isLoading,
  organizationWallets,
  isLoadingWallets,
}: OrganizationDashboardProps) {
  const formatCurrency = (amount: string | number) => {
    return `₦ ${formatNumber(amount)}`;
  };

  const getTodayDate = () => {
    return new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const totalBalance =
    Number(organizationBalances?.data?.totalOrganizationWalletBalance) +
    Number(organizationBalances?.data?.totalCustomerBalance);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#a15555] flex items-center justify-center text-white">
            <BuildingIcon color="#fff" />
          </div>
          <div className="w-2/3">
            <h2 className="font-semibold mb-2 capitalize text-lg">
              {organization?.data?.name || "--"}
            </h2>
            <h3 className="text-primary-text text-sm">
              <span className="font-medium">Org. Id:</span>{" "}
              {organization?.data?.id || "--"}
            </h3>
          </div>
        </div>

        <div className="flex gap-4">
          <InfoCard
            icon={square_wallet}
            label="Wallet Type"
            value={organization?.data?.walletType || "--"}
          />

          <InfoCard
            icon={square_phone}
            label="Phone"
            value={organization?.data?.phone || "--"}
          />

          <InfoCard
            icon={square_email}
            label="Email"
            value={organization?.data?.email || "--"}
          />

          <InfoCard
            icon={square_location}
            label="Address"
            value={organization?.data?.address || "--"}
          />
        </div>
      </div>

      {/* Balances Section */}
      <div>
        <h3 className="text-xl font-semibold mb-6">Balances</h3>
        <div className="grid grid-cols-4 gap-6">
          <BalanceCardTwo
            title="Total Transactions Today"
            amount={organizationBalances?.data?.totalTransactionsToday || "--"}
            subtitle={getTodayDate()}
            // percentage="3.14"
          />

          <BalanceCardTwo
            title="Organisation Total"
            amount={totalBalance || "--"}
            // subtitle={`Net Today: ${formatCurrency(
            //   organizationBalances?.data?.netToday || "--"
            // )}`}
            // percentage="3.14"
          />

          <BalanceCardTwo
            title="Organisation Wallet Bal."
            amount={
              organizationBalances?.data?.totalOrganizationWalletBalance || "--"
            }
            // subtitle={`Net Today: ${formatCurrency(
            //   organizationBalances?.data?.netToday || "--"
            // )}`}
            // percentage="3.14"
          />

          <BalanceCardTwo
            title="Customer Bal."
            amount={organizationBalances?.data?.totalCustomerBalance || "--"}
            // subtitle={`Net Today: ${formatCurrency(
            //   organizationBalances?.data?.netToday || "--"
            // )}`}
            // percentage="3.14"
          />
        </div>
      </div>

      {/* Account Details Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Account Details</h3>
          {organizationWallets?.length > 0 && (
            <Link
              href={`/organizations/${organization?.data?.id}/wallets`}
              className="text-primary font-medium text-sm"
            >
              See all wallets
            </Link>
          )}
        </div>
        <div className="flex gap-6 overflow-x-hidden pb-4">
          {isLoadingWallets ? (
            <div className="flex items-center justify-center w-full py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : organizationWallets?.length < 1 ? (
            <div className="flex items-center justify-center w-full py-8 text-gray-500">
              The organization has no wallets
            </div>
          ) : (
            <div className="flex w-[77vw] gap-6 overflow-x-auto pb-4">
              {organizationWallets
                ?.slice(0, 5)
                .map((wallet: any, index: number) => (
                  <AccountCard
                    key={wallet.walletId}
                    accountNumber={wallet.accountNumber}
                    accountName={wallet.name || "AgroVesto/Marketing"}
                    balance={wallet.availableBalance || "--"}
                    creditsToday={wallet.incomeForToday || "--"}
                    isDefault={index === 0}
                    link={`/organizations/${organization?.data?.id}/wallets/${wallet.walletId}`}
                    variant={index === 0 ? "default" : "secondary"}
                  />
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
