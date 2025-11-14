export interface PayoutItem {
  id: string;
  payoutRef: string;
  beneficiaryName: string;
  beneficiaryAccount: string;
  beneficiaryBank: string;
  amount: string;
  currency: string;
  organisation: string;
  payoutBank: string;
  payoutAccountNumber: string;
  method: string;
  status: "successful" | "pending" | "failed";
  date: string; // human readable
  utcDate: string; // ISO string for filtering
}

export const mockPayouts: PayoutItem[] = [
  {
    id: "pyt_001",
    payoutRef: "PYT-2023-0001",
    organisation: "Sterling Fintech",
    beneficiaryName: "John Doe",
    beneficiaryAccount: "0123456789",
    payoutBank: "United Bank for Africa",
    payoutAccountNumber: "35746857961",
    beneficiaryBank: "Zenith Bank",
    amount: "300,000.00",
    currency: "NGN",
    method: "Bank Transfer",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    utcDate: "2023-11-09T10:59:00Z",
  },
  {
    id: "pyt_002",
    payoutRef: "PYT-2023-0001",
    organisation: "Sterling Fintech",
    beneficiaryName: "John Doe",
    beneficiaryAccount: "0123456789",
    payoutBank: "United Bank for Africa",
    payoutAccountNumber: "35746857961",
    beneficiaryBank: "Zenith Bank",
    amount: "300,000.00",
    currency: "NGN",
    method: "Bank Transfer",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    utcDate: "2023-11-09T10:59:00Z",
  },
  {
    id: "pyt_003",
    payoutRef: "PYT-2023-0001",
    organisation: "Sterling Fintech",
    beneficiaryName: "John Doe",
    beneficiaryAccount: "0123456789",
    payoutBank: "United Bank for Africa",
    payoutAccountNumber: "35746857961",
    beneficiaryBank: "Zenith Bank",
    amount: "300,000.00",
    currency: "NGN",
    method: "Bank Transfer",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    utcDate: "2023-11-09T10:59:00Z",
  },
  {
    id: "pyt_004",
    payoutRef: "PYT-2023-0001",
    organisation: "Sterling Fintech",
    beneficiaryName: "John Doe",
    beneficiaryAccount: "0123456789",
    payoutBank: "United Bank for Africa",
    payoutAccountNumber: "35746857961",
    beneficiaryBank: "Zenith Bank",
    amount: "300,000.00",
    currency: "NGN",
    method: "Bank Transfer",
    status: "successful",
    date: "09 Nov. 2023 11:59am",
    utcDate: "2023-11-09T10:59:00Z",
  },
];

export const mockPayoutsAPI = {
  getPayouts: async (params?: Record<string, any>) => {
    await new Promise((r) => setTimeout(r, 400));

    const {
      search = "",
      status = "all",
      startDate,
      endDate,
      page = 1,
      pageSize = 10,
    } = params || {};

    let data = [...mockPayouts];

    if (search) {
      const q = String(search).toLowerCase();
      data = data.filter((p) =>
        [
          p.payoutRef,
          p.beneficiaryName,
          p.beneficiaryAccount,
          p.beneficiaryBank,
          p.amount,
          p.currency,
          p.method,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    if (status && status !== "all") {
      data = data.filter((p) => p.status === status);
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      data = data.filter((p) => {
        const d = new Date(p.utcDate);
        return d >= start && d <= end;
      });
    }

    const totalCount = data.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    const startIndex = (page - 1) * pageSize;
    const paginated = data.slice(startIndex, startIndex + pageSize);

    return {
      data: {
        data: paginated,
        totalCount,
        totalPages,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
      },
      success: true,
    };
  },

  exportPayouts: async (_params: Record<string, any>) => {
    await new Promise((r) => setTimeout(r, 700));
    const link = document.createElement("a");
    link.href = "data:text/csv;charset=utf-8,Payouts Export";
    link.download = `payouts-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    return { success: true };
  },
};
