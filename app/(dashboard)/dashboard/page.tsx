"use client";
import Authenticated from "@/components/middleware";
import React from "react";
import {
  DashboardHeader,
  TotalBalancesSection,
  RevenueSection,
  OverviewSection,
  OrganizationsSection,
  TransactionsSection,
  CustomersSection,
  ChartsSection,
  TablesSection,
  financialTrendsData,
  transactionVolumeData,
  topOrganizations,
  topCustomers,
  chartConfig,
} from "./_components";
import { useGetLoggedInUser } from "@/hooks/use-auth";
import { useDashboardAnalytics } from "@/hooks/use-dashboard";

const Dashboard = () => {
  const handleDateRangeChange = (range: string) => {
    // Handle date range change logic here
  };
  const { user } = useGetLoggedInUser();

  // const { data } = useDashboardAnalytics();

  return (
    <div className="space-y-10 p-6">
      <DashboardHeader title={`Hi ${user?.data?.username}`} />
      <TotalBalancesSection onDateRangeChange={handleDateRangeChange} />
      {/* <RevenueSection /> */}
      <OverviewSection />
      <OrganizationsSection />
      <TransactionsSection />
      {/* <CustomersSection /> */}
      {/* <ChartsSection
        financialTrendsData={financialTrendsData}
        transactionVolumeData={transactionVolumeData}
        chartConfig={chartConfig}
      /> */}
      {/* <TopOrganizationsSection /> */}
      <TablesSection />
    </div>
  );
};

export default Authenticated(Dashboard);
