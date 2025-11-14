export interface CorporateTransaction {
  id: string;
  organization: string;
  corporateWallet: string;
  sender: {
    name: string;
    accountNumber: string;
    bank: string;
  };
  beneficiary: {
    name: string;
    accountNumber: string;
    bank: string;
  };
  amount: string;
  currency: string;
  status: "successful" | "failed" | "reversed" | "pending";
  date: string;
  transactionType: "credit" | "debit";
}

// Mock corporate transactions data
export const mockCorporateTransactions: CorporateTransaction[] = [
  {
    id: "corp_txn_001",
    organization: "Sterling Fintech",
    corporateWallet: "Olayemi Ayotunde",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
  {
    id: "corp_txn_002",
    organization: "Aku Microfinance",
    corporateWallet: "Salvy Inumedu",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "failed",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
  {
    id: "corp_txn_003",
    organization: "Piggy Vest",
    corporateWallet: "Screcento Maduka",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "reversed",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
  {
    id: "corp_txn_004",
    organization: "Sterling Fintech",
    corporateWallet: "Atlas Folusho",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "pending",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
  {
    id: "corp_txn_005",
    organization: "Aku Microfinance",
    corporateWallet: "Olayemi Ayotunde",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    transactionType: "credit",
  },
  {
    id: "corp_txn_006",
    organization: "Piggy Vest",
    corporateWallet: "Salvy Inumedu",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
  {
    id: "corp_txn_007",
    organization: "Sterling Fintech",
    corporateWallet: "Screcento Maduka",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "failed",
    date: "09 Nov. 2023 11:59am",
    transactionType: "credit",
  },
  {
    id: "corp_txn_008",
    organization: "Aku Microfinance",
    corporateWallet: "Atlas Folusho",
    sender: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    beneficiary: {
      name: "John Doe Minato",
      accountNumber: "2202209467336",
      bank: "Zenith Bank",
    },
    amount: "300,000.00",
    currency: "NGN",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    transactionType: "debit",
  },
];

// Mock API functions for corporate transactions
export const mockCorporateTransactionsAPI = {
  getCorporateTransactions: async (params?: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredData = [...mockCorporateTransactions];
    const {
      search,
      status,
      transactionType,
      startDate,
      endDate,
      page = 1,
      pageSize = 10,
    } = params || {};

    // Search functionality
    if (search) {
      filteredData = filteredData.filter(
        (transaction) =>
          transaction.organization
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          transaction.corporateWallet
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          transaction.sender.accountNumber.includes(search) ||
          transaction.sender.bank.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filtering
    if (status && status !== "all") {
      filteredData = filteredData.filter(
        (transaction) => transaction.status === status
      );
    }

    // Transaction type filtering
    if (transactionType && transactionType !== "all") {
      filteredData = filteredData.filter(
        (transaction) => transaction.transactionType === transactionType
      );
    }

    // Date range filtering
    if (startDate && endDate) {
      filteredData = filteredData.filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        const start = new Date(startDate);
        const end = new Date(endDate);
        return transactionDate >= start && transactionDate <= end;
      });
    }

    // Pagination
    const totalCount = filteredData.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
      data: {
        data: paginatedData,
        totalCount,
        totalPages,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
      },
      success: true,
    };
  },

  exportCorporateTransactions: async (params: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate file download
    const link = document.createElement("a");
    link.href = "data:text/csv;charset=utf-8,Corporate Transactions Export";
    link.download = `corporate-transactions-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    link.click();

    return { success: true, message: "Export completed" };
  },
};
