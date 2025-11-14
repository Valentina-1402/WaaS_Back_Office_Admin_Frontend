import WalletIcon from "@/app/assets/svgs/WalletIcon";
import BorderlessTable from "@/components/tables/data-table/borderless-table";
import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

export type Charge = {
  service: string;
  chargeNGN: string;
  chargeUSD: string;
  period: string;
};

const Charges = () => {
  const data: Charge[] = [
    {
      service: "General charges",
      chargeNGN: "N4.00",
      chargeUSD: "$4.00",
      period: "Monthly",
    },
    {
      service: "OTP Request",
      chargeNGN: "N3.00",
      chargeUSD: "$3.00",
      period: "Per call",
    },
    {
      service: "Wallet Creation",
      chargeNGN: "$100.00",
      chargeUSD: "$100.00",
      period: "Per creation",
    },
    {
      service: "Cards",
      chargeNGN: "N500.00",
      chargeUSD: "$500.00",
      period: "Per creation",
    },
    {
      service: "Transfers",
      chargeNGN: "N10.00",
      chargeUSD: "$10.00",
      period: "Per transfer",
    },
    {
      service: "Address Verification",
      chargeNGN: "N200.00",
      chargeUSD: "$200.00",
      period: "Per call",
    },
  ];

  const columnHelper = createColumnHelper<Charge>();

  const columns = [
    columnHelper.accessor("service", {
      header: "Service",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("chargeNGN", {
      header: "Charge (NGN)",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("chargeUSD", {
      header: "Charge (USD)",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("period", {
      header: "Period",
      cell: (info) => info.getValue(),
    }),
  ];

  return (
    <div>
      {/* <BorderlessTable
        data={data}
        columns={columns}
        title={
          <div className="flex items-center gap-x-3">
            <WalletIcon color="#725AC1" />
            <h3 className="font-medium text-base text-[#696969] leading-none mb-1">
              Charges
            </h3>
          </div>
        }
      /> */}
    </div>
  );
};

export default Charges;
