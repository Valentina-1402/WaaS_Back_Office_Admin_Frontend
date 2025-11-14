import { ColumnDef } from "@tanstack/react-table";
import {
  Organization,
  Customer,
  TopPerformingWallet,
  TopOrganization,
} from "./types";
import { Button } from "@/components/ui/button";

// Top Organizations Table Columns
export const getTopOrganizationsColumns = (): ColumnDef<TopOrganization>[] => [
  {
    accessorKey: "position",
    header: "Rank",
  },
  {
    accessorKey: "organizationName",
    header: "Organization Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        {row.getValue("organizationName")}
      </div>
    ),
  },
  {
    accessorKey: "organizationWalletType",
    header: "Wallet Type",
  },
  {
    accessorKey: "organizationDateCreated",
    header: "Date Created",
    cell: ({ row }) => {
      const date = row.getValue("organizationDateCreated") as string;
      return new Date(date).toLocaleDateString();
    },
  },
  {
    accessorKey: "customerWalletCount",
    header: "Customer Wallets",
  },
  {
    accessorKey: "customerBalanceForOrganization",
    header: "Total Cust. Wal. Bal.",
    cell: ({ row }) => {
      const amount = row.getValue("customerBalanceForOrganization") as number;
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: 2,
      }).format(amount);
    },
  },
];

// Top Performing Wallets Table Columns
export const getTopPerformingWalletsColumns =
  (): ColumnDef<TopPerformingWallet>[] => [
    {
      accessorKey: "position",
      header: "Rank",
    },
    {
      accessorKey: "organizationName",
      header: "Organization Name",
      cell: ({ row }) => {
        const organizationName = row.getValue("organizationName") as
          | string
          | null;
        return (
          <div className="flex items-center gap-2">
            {organizationName || "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "customerFullName",
      header: "Customer Name",
      cell: ({ row }) => {
        const customerFullName = row.getValue("customerFullName") as
          | string
          | null;
        return (
          <div className="flex items-center gap-2">
            {customerFullName || "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "walletClassType",
      header: "Wallet Type",
      cell: ({ row }) => {
        const walletClassType = row.getValue("walletClassType") as string;
        return <div className="flex items-center gap-2">{walletClassType}</div>;
      },
    },
    {
      accessorKey: "walletOwnerType",
      header: "Owner By",
      cell: ({ row }) => {
        const walletOwnerType = row.getValue("walletOwnerType") as string;
        return (
          <div className="flex items-center gap-2">
            {walletOwnerType === "Organization Wallet"
              ? "Organization"
              : "Customer"}
          </div>
        );
      },
    },
    {
      accessorKey: "walletAccountNumber",
      header: "Account No.",
    },
    {
      accessorKey: "availableBalance",
      header: "Balance",
      cell: ({ row }) => {
        const amount = row.getValue("availableBalance") as number;
        return new Intl.NumberFormat("en-NG", {
          style: "currency",
          currency: "NGN",
          minimumFractionDigits: 2,
        }).format(amount);
      },
    },

    // {
    //   id: "actions",
    //   header: "Action",
    //   cell: () => (
    //     <Button variant="ghost" size="sm">
    //       ...
    //     </Button>
    //   ),
    // },
  ];

// Transaction Volume Table Columns
export const getTransactionVolumeColumns =
  (): ColumnDef<TopPerformingWallet>[] => [
    {
      accessorKey: "position",
      header: "Rank",
    },
    {
      accessorKey: "organizationName",
      header: "Organisation name",
      cell: ({ row }) => {
        const organizationName = row.getValue("organizationName") as
          | string
          | null;
        return (
          <div className="flex items-center gap-2">
            {/* <div className="w-3 h-3 bg-gray-400 rounded-full"></div> */}
            {organizationName || "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "customerFullName",
      header: "Customer name",
      cell: ({ row }) => {
        const customerFullName = row.getValue("customerFullName") as
          | string
          | null;
        return customerFullName || "N/A";
      },
    },
    {
      accessorKey: "walletClassType",
      header: "Wallet Type",
    },
    {
      accessorKey: "walletOwnerType",
      header: "Owned by",
      cell: ({ row }) => {
        const walletOwnerType = row.getValue("walletOwnerType") as string;
        return walletOwnerType === "Organization Wallet"
          ? "Organisation"
          : "Customer";
      },
    },
    {
      accessorKey: "walletAccountNumber",
      header: "Account No.",
    },
    {
      accessorKey: "availableBalance",
      header: "Balance",
      cell: ({ row }) => {
        const amount = row.getValue("availableBalance") as number;
        return new Intl.NumberFormat("en-NG", {
          style: "currency",
          currency: "NGN",
          minimumFractionDigits: 2,
        }).format(amount);
      },
    },
    {
      accessorKey: "transactionCount",
      header: "Tx. Vol.",
      cell: ({ row }) => {
        const volume = row.getValue("transactionCount") as number;
        return volume || 0;
      },
    },
    // {
    //   id: "actions",
    //   header: "",
    //   cell: () => (
    //     <Button variant="ghost" size="sm">
    //       ...
    //     </Button>
    //   ),
    // },
  ];

// Transaction Value Table Columns
export const getTransactionValueColumns =
  (): ColumnDef<TopPerformingWallet>[] => [
    {
      accessorKey: "position",
      header: "Rank",
    },
    {
      accessorKey: "organizationName",
      header: "Organisation name",
      cell: ({ row }) => {
        const organizationName = row.getValue("organizationName") as
          | string
          | null;
        return (
          <div className="flex items-center gap-2">
            {/* <div className="w-3 h-3 bg-gray-400 rounded-full"></div> */}
            {organizationName || "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "customerFullName",
      header: "Customer name",
      cell: ({ row }) => {
        const customerFullName = row.getValue("customerFullName") as
          | string
          | null;
        return customerFullName || "N/A";
      },
    },
    {
      accessorKey: "walletClassType",
      header: "Wallet Type",
    },
    {
      accessorKey: "walletOwnerType",
      header: "Owned by",
      cell: ({ row }) => {
        const walletOwnerType = row.getValue("walletOwnerType") as string;
        return walletOwnerType === "Organization Wallet"
          ? "Organisation"
          : "Customer";
      },
    },
    {
      accessorKey: "walletAccountNumber",
      header: "Account No.",
    },
    {
      accessorKey: "availableBalance",
      header: "Balance",
      cell: ({ row }) => {
        const amount = row.getValue("availableBalance") as number;
        return new Intl.NumberFormat("en-NG", {
          style: "currency",
          currency: "NGN",
          minimumFractionDigits: 2,
        }).format(amount);
      },
    },
    {
      accessorKey: "transactionValue",
      header: "Tx. Val.",
      cell: ({ row }) => {
        const value = row.getValue("transactionValue") as number;
        return new Intl.NumberFormat("en-NG", {
          style: "currency",
          currency: "NGN",
          minimumFractionDigits: 2,
        }).format(value);
      },
    },
    // {
    //   id: "actions",
    //   header: "",
    //   cell: () => (
    //     <Button variant="ghost" size="sm">
    //       ...
    //     </Button>
    //   ),
    // },
  ];
