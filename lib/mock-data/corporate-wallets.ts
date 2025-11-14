export interface CorporateWallet {
  id: string;
  walletId: string;
  organisation: string;
  walletName: string;
  walletTier: string;
  currency: string;
  balance: string;
  dateCreated: string;
  status: "active" | "inactive" | "suspended";
}

// Mock corporate wallets data
export const mockCorporateWallets: CorporateWallet[] = [
  {
    id: "corp_wallet_001",
    walletId: "BG723WAL64",
    organisation: "Sterling Fintech",
    walletName: "Olayemi Ayotunde",
    walletTier: "Tier 3",
    currency: "NGN",
    balance: "N510,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
  {
    id: "corp_wallet_002",
    walletId: "BG723WAL65",
    organisation: "Aku Microfinance",
    walletName: "Salvy Inumedu",
    walletTier: "Tier 3",
    currency: "NGN",
    balance: "N300,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
  {
    id: "corp_wallet_003",
    walletId: "BG723WAL66",
    organisation: "Piggy Vest",
    walletName: "Screcento Maduka",
    walletTier: "Tier 3",
    currency: "NGN",
    balance: "N450,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
  {
    id: "corp_wallet_004",
    walletId: "BG723WAL67",
    organisation: "Sterling Fintech",
    walletName: "Atlas Folusho",
    walletTier: "Tier 3",
    currency: "NGN",
    balance: "N750,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
  {
    id: "corp_wallet_005",
    walletId: "BG723WAL68",
    organisation: "Aku Microfinance",
    walletName: "Olayemi Ayotunde",
    walletTier: "Tier 2",
    currency: "NGN",
    balance: "N200,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "inactive",
  },
  {
    id: "corp_wallet_006",
    walletId: "BG723WAL69",
    organisation: "Piggy Vest",
    walletName: "Salvy Inumedu",
    walletTier: "Tier 1",
    currency: "NGN",
    balance: "N150,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "suspended",
  },
  {
    id: "corp_wallet_007",
    walletId: "BG723WAL70",
    organisation: "Sterling Fintech",
    walletName: "Screcento Maduka",
    walletTier: "Tier 3",
    currency: "NGN",
    balance: "N600,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
  {
    id: "corp_wallet_008",
    walletId: "BG723WAL71",
    organisation: "Aku Microfinance",
    walletName: "Atlas Folusho",
    walletTier: "Tier 2",
    currency: "NGN",
    balance: "N400,000.00",
    dateCreated: "09 Nov. 2023 11:59am",
    status: "active",
  },
];

// Mock API functions for corporate wallets
export const mockCorporateWalletsAPI = {
  getCorporateWallets: async (params?: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredData = [...mockCorporateWallets];
    const {
      search,
      status,
      currency,
      startDate,
      endDate,
      page = 1,
      pageSize = 10,
    } = params || {};

    // Search functionality
    if (search) {
      filteredData = filteredData.filter(
        (wallet) =>
          wallet.organisation.toLowerCase().includes(search.toLowerCase()) ||
          wallet.walletName.toLowerCase().includes(search.toLowerCase()) ||
          wallet.walletId.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filtering
    if (status && status !== "all") {
      filteredData = filteredData.filter((wallet) => wallet.status === status);
    }

    // Currency filtering
    if (currency && currency !== "all") {
      filteredData = filteredData.filter(
        (wallet) => wallet.currency === currency
      );
    }

    // Date range filtering
    if (startDate && endDate) {
      filteredData = filteredData.filter((wallet) => {
        const walletDate = new Date(wallet.dateCreated);
        const start = new Date(startDate);
        const end = new Date(endDate);
        return walletDate >= start && walletDate <= end;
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

  exportCorporateWallets: async (params: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate file download
    const link = document.createElement("a");
    link.href = "data:text/csv;charset=utf-8,Corporate Wallets Export";
    link.download = `corporate-wallets-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    link.click();

    return { success: true, message: "Export completed" };
  },
};
