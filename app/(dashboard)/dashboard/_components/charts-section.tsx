import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Calendar, ChevronDown } from "lucide-react";
import { ChartData, ChartConfig } from "./types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import dynamic from "next/dynamic";
import { FiActivity } from "react-icons/fi";
import { RiBarChartLine } from "react-icons/ri";

// Dynamically import ApexCharts to avoid SSR issues
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

interface ChartSectionProps {
  financialTrendsData: ChartData[];
  transactionVolumeData: ChartData[];
  chartConfig: ChartConfig;
}

export default function ChartsSection({
  financialTrendsData,
  transactionVolumeData,
  chartConfig,
}: ChartSectionProps) {
  const [financialChartType, setFinancialChartType] = useState<string>("line");
  const [transactionChartType, setTransactionChartType] =
    useState<string>("line");

  // Convert ChartData to ApexCharts format
  const convertToApexData = (data: ChartData[]) => {
    const categories = data.map((item) => item.month);
    const inflows = data.map((item) => item.Inflows);
    const outflows = data.map((item) => item.Outflows);

    return {
      categories,
      series: [
        {
          name: "Inflows",
          data: inflows,
        },
        {
          name: "Outflows",
          data: outflows,
        },
      ],
    };
  };

  const financialApexData = convertToApexData(financialTrendsData);
  const transactionApexData = convertToApexData(transactionVolumeData);

  // ApexCharts options for bar charts
  const getBarOptions = (categories: string[]) => ({
    chart: {
      type: "bar" as const,
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 5,
        borderRadiusApplication: "end" as const,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: categories,
    },
    yaxis: {
      title: {
        text: "Amount",
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toString();
        },
      },
    },
    colors: ["#3B82F6", "#EF4444"],
  });

  // ApexCharts options for line charts
  const getLineOptions = (categories: string[]) => ({
    chart: {
      type: "line" as const,
      height: 350,
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: "smooth" as const,
      width: 3,
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: categories,
    },
    yaxis: {
      title: {
        text: "Amount",
      },
    },
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toString();
        },
      },
    },
    colors: ["#3B82F6", "#EF4444"],
  });

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Analytics & Trends
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Trends Chart */}
        <Card className="p-6 rounded-[12px] border border-[#E4E4E4]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Financial Trends</h3>
            <div className="flex items-center gap-2">
              <ToggleGroup
                type="single"
                value={financialChartType}
                onValueChange={(value) => {
                  if (value) setFinancialChartType(value);
                }}
                className="bg-[#DFDFDF] border rounded-[8px] data-[state=on]:rounded-[10px] p-1 border-none"
              >
                <ToggleGroupItem
                  value="line"
                  className="rounded-[8px] data-[state=on]:bg-white data-[state=on]:text-[#21212180]"
                >
                  <FiActivity className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="bar"
                  className="rounded-[8px] data-[state=on]:bg-white data-[state=on]:text-[#21212180]"
                >
                  <RiBarChartLine className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
                  >
                    <Calendar className="h-4 w-4" />
                    Yearly
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-32 border-[#B1ABA0] rounded-[8px]">
                  <DropdownMenuItem>Weekly</DropdownMenuItem>
                  <DropdownMenuItem>Monthly</DropdownMenuItem>
                  <DropdownMenuItem>Bi-annual</DropdownMenuItem>
                  <DropdownMenuItem>Quarterly</DropdownMenuItem>
                  <DropdownMenuItem>Yearly</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="h-80">
            <ReactApexChart
              key={`financial-${financialChartType}`}
              options={
                financialChartType === "bar"
                  ? getBarOptions(financialApexData.categories)
                  : getLineOptions(financialApexData.categories)
              }
              series={financialApexData.series}
              type={financialChartType === "bar" ? "bar" : "line"}
              height={320}
            />
          </div>
        </Card>

        {/* Transaction Volume Chart */}
        <Card className="p-6 rounded-[12px] border border-[#E4E4E4]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Transaction Volume</h3>
            <div className="flex items-center gap-2">
              <ToggleGroup
                type="single"
                value={transactionChartType}
                onValueChange={(value) => {
                  if (value) setTransactionChartType(value);
                }}
                className="bg-[#DFDFDF] border rounded-[8px] data-[state=on]:rounded-[10px] p-1 border-none"
              >
                <ToggleGroupItem
                  value="line"
                  className="rounded-[8px] data-[state=on]:bg-white data-[state=on]:text-[#21212180]"
                >
                  <FiActivity className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="bar"
                  className="rounded-[8px] data-[state=on]:bg-white data-[state=on]:text-[#21212180]"
                >
                  <RiBarChartLine className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
                  >
                    <Calendar className="h-4 w-4" />
                    Weekly
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-32 border-[#B1ABA0] rounded-[8px]">
                  <DropdownMenuItem>Weekly</DropdownMenuItem>
                  <DropdownMenuItem>Monthly</DropdownMenuItem>
                  <DropdownMenuItem>Bi-annual</DropdownMenuItem>
                  <DropdownMenuItem>Quarterly</DropdownMenuItem>
                  <DropdownMenuItem>Yearly</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="h-80">
            <ReactApexChart
              key={`transaction-${transactionChartType}`}
              options={
                transactionChartType === "line"
                  ? getLineOptions(transactionApexData.categories)
                  : getBarOptions(transactionApexData.categories)
              }
              series={transactionApexData.series}
              type={transactionChartType === "line" ? "line" : "bar"}
              height={320}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
