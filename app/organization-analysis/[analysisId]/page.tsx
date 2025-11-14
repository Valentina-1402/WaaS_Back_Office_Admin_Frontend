"use client";
import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";
import { useParams } from "next/navigation";
import { useOrganizationById } from "@/hooks/use-organization";
import { useWeekWeekWalletCount } from "@/hooks/use-dashboard";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import moment from "moment";

// Dynamically import ApexCharts to avoid SSR issues
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

// Convert the weekly data to ApexCharts format
const getApexData = (
  data: Array<{
    weekCount: number;
    walletCount: number;
    weekStartDate: string;
    weekEndDate: string;
  }>
) => {
  const categories = data.map(
    (item) =>
      `${moment(item.weekStartDate).format("DD/MM/YYYY")} - ${moment(
        item.weekEndDate
      ).format("DD/MM/YYYY")}`
  );
  const walletCounts = data.map((item) => item.walletCount);

  return {
    categories,
    seriesBar: [
      {
        name: "Wallets Created",
        data: walletCounts,
      },
    ],
    seriesLine: [
      {
        name: "Wallets Created",
        data: walletCounts,
      },
    ],
  };
};

// Bar chart options
const getBarOptions = (categories: string[]) => ({
  chart: {
    type: "bar" as const,
    height: 350,
    toolbar: {
      show: true,
      tools: {
        download: false,
        selection: true,
        zoom: true,
        zoomin: true,
        zoomout: true,
        pan: true,
        reset: true,
      },
    },
    zoom: { enabled: true },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "55%",
      borderRadius: 5,
      borderRadiusApplication: "end" as const,
    },
  },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ["transparent"] },
  xaxis: {
    categories,
    tickPlacement: "between" as const,
    labels: { rotate: -45, hideOverlappingLabels: true, trim: true },
  },
  yaxis: { title: { text: "Count" } },
  fill: { opacity: 1 },
  tooltip: {
    shared: true,
    intersect: false,
    y: {
      formatter: function (val: number) {
        return `${val}`;
      },
    },
  },
  colors: ["#3B82F6"],
});

// Line chart options
const getLineOptions = (categories: string[]) => ({
  chart: {
    type: "line" as const,
    height: 350,
    toolbar: {
      show: true,
      tools: {
        download: false,
        selection: true,
        zoom: true,
        zoomin: true,
        zoomout: true,
        pan: true,
        reset: true,
      },
    },
    zoom: { enabled: true },
  },
  stroke: { curve: "smooth" as const, width: 3 },
  markers: { size: 0 },
  dataLabels: { enabled: false },
  xaxis: {
    categories,
    tickPlacement: "between" as const,
    labels: {
      rotate: -45,
      hideOverlappingLabels: true,
      trim: true,
    },
  },
  yaxis: { title: { text: "Count" } },
  colors: ["#10B981"],
  tooltip: { intersect: false },
});

export default function OrganizationAnalysisChartsPage() {
  const params = useParams();
  const analysisId = (params?.analysisId as string) || ""; // organizationId
  const { organization } = useOrganizationById(analysisId);
  const {
    data: weeklyDataResponse,
    isLoading,
    isFetching,
  } = useWeekWeekWalletCount(analysisId);

  const [weeksWindow, setWeeksWindow] = useState<number | "all">(12);

  const weeklyData = weeklyDataResponse?.data ?? [];
  const displayedWeeklyData = useMemo(() => {
    if (weeksWindow === "all") return weeklyData;
    const start = Math.max(0, weeklyData.length - weeksWindow);
    return weeklyData.slice(start);
  }, [weeklyData, weeksWindow]);

  const apexData = useMemo(
    () => getApexData(displayedWeeklyData),
    [displayedWeeklyData]
  );

  return (
    <div className="px-6 py-6 space-y-6">
      <div className="flex items-center justify-between mb-2 gap-4 flex-wrap">
        <h1 className="text-xl font-semibold text-gray-800">
          {organization?.data?.name ?? "Organization"}
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Range:</span>
          <Select
            value={String(weeksWindow)}
            onValueChange={(val) => {
              if (val === "all") setWeeksWindow("all");
              else setWeeksWindow(parseInt(val, 10));
            }}
          >
            <SelectTrigger className="w-[160px] rounded-[8px]">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent className="rounded-[8px] border-none">
              <SelectItem value="8" className="cursor-pointer rounded-[4px]">
                Last 8 weeks
              </SelectItem>
              <SelectItem value="12" className="cursor-pointer rounded-[4px]">
                Last 12 weeks
              </SelectItem>
              <SelectItem value="24" className="cursor-pointer rounded-[4px]">
                Last 24 weeks
              </SelectItem>
              <SelectItem value="52" className="cursor-pointer rounded-[4px]">
                Last 52 weeks
              </SelectItem>
              <SelectItem value="all" className="cursor-pointer rounded-[4px]">
                All weeks
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        <Card className="rounded-[15px] border-gray-200">
          <CardContent className="p-6">
            <h2 className="text-sm font-semibold mb-4">
              Wallets Created Per Week
            </h2>
            {isLoading || isFetching ? (
              <div className="grid gap-y-3">
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
              </div>
            ) : (
              <ReactApexChart
                options={getBarOptions(apexData.categories)}
                series={apexData.seriesBar}
                type="bar"
                height={370}
              />
            )}
          </CardContent>
        </Card>

        <Card className="rounded-[15px] border-gray-200">
          <CardContent className="p-6">
            <h2 className="text-sm font-semibold mb-4">
              Wallets Created (Line)
            </h2>
            {isLoading || isFetching ? (
              <div className="grid gap-y-3">
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
                <Skeleton className="h-[20px] w-full rounded-md" />
              </div>
            ) : (
              <ReactApexChart
                options={getLineOptions(apexData.categories)}
                series={apexData.seriesLine}
                type="line"
                height={370}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
