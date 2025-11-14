"use client";
import OverviewGrid from "@/components/overview-grid";
import routesPath from "@/utils/routes";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { customerData } from "../data";
import { AllCustomersTable } from "@/components/tables/customers-table/all-customers-table";
import { getCustomersColumns } from "@/components/tables/customers-table/customers-table-column";
import moment from "moment";

const { CUSTOMER_ROUTE } = routesPath;

interface MapCustomerDataProps {
  id: number;
  userId: string;
  customerName: string;
  accountsCurrency: string[];
  totalUsd: string;
  totalNgn: string;
  dateJoined: string;
  status: string;
}

const stats = [
  {
    label: "Total Organizations",
    value: 381,
    color: "text-purple-500",
    bg: "bg-[#FFF7E5]",
    iconColor: "#725AC1",
    icon: <></>,
  },
  {
    label: "Active Organizations",
    value: 158,
    color: "text-green-500",
    bg: "bg-[#EBF8EB]",
    iconColor: "#34B53A",
    icon: <></>,
  },
  {
    label: "Inactive Organizations",
    value: 28,
    color: "text-gray-500",
    bg: "bg-[#EDEEF1]",
    iconColor: "#47536C",
    icon: <></>,
  },
  {
    label: "New Organizations",
    value: 28,
    color: "text-yellow-500",
    bg: "bg-[#FFF7E5]",
    iconColor: "#FF9900",
    icon: <></>,
  },
];

const Customers = () => {
  const router = useRouter();
  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);

  const mapCustomersData = useMemo(
    () =>
      customerData
        ? customerData?.map((item: MapCustomerDataProps) => {
            return {
              id: item.id,
              userId: item.userId,
              customerName: item.customerName,
              accountsCurrency: item.accountsCurrency,
              totalUsd: item.totalUsd,
              totalNgn: item.totalNgn,
              dateJoined:
                moment(item.dateJoined).format("DD MMM. YYYY hh:mma") ?? "-",
              status: item.status,
            };
          })
        : [],
    []
  );

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View customer",
      value: "view",
      onClick: (item: string) => {
        router.push(`${CUSTOMER_ROUTE}/${item}`);
      },
    },
    {
      id: 2,
      title: "Deactivate customer",
      value: "deactivate",
      onClick: (item: any) => {},
    },
  ];

  const tableData = {
    data: mapCustomersData || [],
    pageCount: 3,
    itemsCount: 20,
    currentPage: 2,

    setSelectedRows: setSelectedRows,
    table: table,
  };

  const columns = useMemo(
    () =>
      getCustomersColumns({
        moreDropdownMenu,
      }),
    []
  );

  return (
    <div>
      {" "}
      <OverviewGrid stats={stats} />
      <AllCustomersTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Customers;
