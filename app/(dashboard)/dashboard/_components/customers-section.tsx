import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CustomerCardProps {
  title: string;
  value: string;
  dateRange: string;
  growthPercentage: string;
}

const CustomerCard: React.FC<CustomerCardProps> = ({
  title,
  value,
  dateRange,
  growthPercentage,
}) => (
  <Card className="p-6 rounded-[12px] min-h-[130px] border border-[#E4E4E4]">
    <div className="h-full flex flex-col justify-between">
      <div className="flex justify-between items-center w-full">
        <p className="text-sm text-gray-600">{title}</p>
        <div className="flex items-center gap-2 bg-[#3FC7001A] rounded-[12px]">
          <span className="text-xs text-[#3FC700] px-2 py-1">
            {growthPercentage}
          </span>
        </div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-gray-500">{dateRange}</p>
    </div>
  </Card>
);

export default function CustomersSection() {
  const customerCards = [
    {
      title: "Total Customers",
      value: "2,863",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.34%",
    },
    {
      title: "Average Customer Bal",
      value: "₦ 2,863.98",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
    {
      title: "Total Customer. Tx. Value",
      value: "₦ 7,769,143,375.73",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
    {
      title: "Total Customer. Tx. Volume",
      value: "721,385",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.34%",
    },
    {
      title: "Total Customer Inflow",
      value: "₦ 2,863.98",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
    {
      title: "Total Customer Outflow",
      value: "₦ 2,863.98",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
    {
      title: "Average Bal. Per Customer",
      value: "₦ 2,863.98",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
    {
      title: "Average Customer Bal",
      value: "₦ 2,863.98",
      dateRange: "01 Jan, '25 - Mar 30, '25",
      growthPercentage: "3.14%",
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Customers</h2>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]"
              >
                <Calendar className="h-4 w-4" />
                Last 90 Days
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {customerCards.map((card, index) => (
          <CustomerCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}
