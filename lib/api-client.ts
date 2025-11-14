import { useAuthStore } from "./auth";
import { toast } from "sonner";
import { mockCorporateCustomersAPI } from "./mock-data/corporate-customers";
import { buildQueryString } from "@/utils/strings/buildQueryString";

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

class ApiError extends Error {
  constructor(public status: number, message: any) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    if (response.status === 401) {
      useAuthStore.getState().logout?.(); // Ensure you have a logout method
    }

    // Clone the response to avoid "body stream already read" error
    const responseClone = response.clone();

    // Try to parse error response as JSON first
    try {
      const errorData = await response.json();
      throw new ApiError(
        response.status,
        errorData.message || "Request failed"
      );
    } catch (parseError) {
      // If JSON parsing fails, get text content from the cloned response
      try {
        const errorText = await responseClone.text();
        throw new ApiError(
          response.status,
          errorText || `Request failed with status ${response.status}`
        );
      } catch (textError) {
        // If both parsing methods fail, throw a generic error
        throw new ApiError(
          response.status,
          textError || `Request failed with status ${response.status}`
        );
      }
    }
  }

  try {
    return await response.json();
  } catch (parseError) {
    throw new ApiError(500, "Failed to parse response as JSON");
  }
}

export const apiClient = {
  async post(endpoint: string, data?: any, customToken?: string) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    return handleResponse(response);
  },

  async put(endpoint: string, data?: any, params?: any, customToken?: string) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Convert params object to query string
    const queryString = params
      ? "?" + new URLSearchParams(params).toString()
      : "";

    const response = await fetch(`${API_BASE_URL}${endpoint}${queryString}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(data),
    });

    return handleResponse(response);
  },

  async patch(
    endpoint: string,
    data?: any,
    params?: any,
    customToken?: string
  ) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Convert params object to query string
    const queryString = params
      ? "?" + new URLSearchParams(params).toString()
      : "";

    const response = await fetch(`${API_BASE_URL}${endpoint}${queryString}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(data),
    });

    return handleResponse(response);
  },

  async delete(endpoint: string, customToken?: string) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers,
    });

    return handleResponse(response);
  },

  async get(
    endpoint: string,
    params?: Record<string, any>,
    customToken?: string,
    exportName?: string
  ) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Convert params object to query string
    const queryString = params
      ? "?" + new URLSearchParams(params).toString()
      : "";
    const response = await fetch(`${API_BASE_URL}${endpoint}${queryString}`, {
      method: "GET",
      headers,
    });

    // First check if the response is successful
    if (!response.ok) {
      // Handle error responses
      if (response.status === 401) {
        useAuthStore.getState().logout?.();
        throw new ApiError(401, "Unauthorized");
      }

      // Log error details for debugging
      console.warn(`API Error: ${response.status} ${response.statusText}`, {
        url: response.url,
        contentType: response.headers.get("content-type"),
        contentDisposition: response.headers.get("content-disposition"),
      });

      // Try to parse error response as JSON first
      try {
        const errorData = await response.json();
        if (errorData.statusCode === 403) {
          const errorMessage =
            errorData.message ||
            "Access denied. You don't have permission to access this resource.";
          toast.error(errorMessage);
          throw new ApiError(403, errorMessage);
        }
        throw new ApiError(
          response.status,
          errorData.message || "Request failed"
        );
      } catch (parseError) {
        // If JSON parsing fails, throw generic error
        throw new ApiError(
          response.status,
          `Request failed with status ${response.status}`
        );
      }
    }

    const contentType = response.headers.get("content-type");

    // Handle file downloads for export requests
    if (exportName) {
      const contentDisposition = response.headers.get("content-disposition");
      const isFileDownload =
        contentDisposition &&
        (contentDisposition.includes("attachment") ||
          contentDisposition.includes("filename"));

      // Check if this is a file download based on content type or disposition
      const isFileContent =
        contentType &&
        (contentType.includes(
          "application/vnd.openxmlformats-officedocument"
        ) || // XLSX
          contentType.includes("application/vnd.ms-excel") || // XLS
          contentType.includes(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          ) || // XLS
          contentType.includes("text/csv") || // CSV
          contentType.includes("application/pdf") || // PDF
          contentType.includes("application/octet-stream") || // Binary files
          isFileDownload);

      if (isFileContent) {
        // Handle file download (CSV, XLSX, PDF, etc.)
        const blob = await response.blob();

        // Extract filename from content-disposition header if available
        let fileName = `${exportName}.${params?.fileType || "csv"}`;
        if (contentDisposition) {
          const filenameMatch = contentDisposition.match(
            /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/
          );
          if (filenameMatch && filenameMatch[1]) {
            fileName = filenameMatch[1].replace(/['"]/g, "");
          }
        }

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.click();
        window.URL.revokeObjectURL(url);

        return null;
      }

      // For export requests that don't have proper file headers, try to handle as CSV
      try {
        const responseText = await response.text();

        // Check if it looks like CSV data (contains commas and doesn't look like JSON)
        if (
          responseText.includes(",") &&
          !responseText.trim().startsWith("{") &&
          !responseText.trim().startsWith("[")
        ) {
          // This is likely CSV data, create a blob and download it
          const blob = new Blob([responseText], {
            type: "text/csv",
          });
          const fileName = `${exportName}.csv`;

          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = fileName;
          link.click();
          window.URL.revokeObjectURL(url);

          return null;
        }

        // If it's not CSV, try to parse as JSON
        try {
          const data = JSON.parse(responseText);
          return data;
        } catch (jsonError) {
          // If JSON parsing fails, it might be some other format
          throw new ApiError(500, "Response format not supported");
        }
      } catch (textError) {
        // If we can't get as text, fall back to the original logic
        throw new ApiError(500, "Failed to process export response");
      }
    }

    // Default to JSON handling (only if not an export request)
    if (!exportName) {
      try {
        const data = await response.json();
        return data;
      } catch (parseError) {
        throw new ApiError(500, "Failed to parse response as JSON");
      }
    }
  },

  async postFormData(
    endpoint: string,
    formData: FormData,
    customToken?: string
  ) {
    const token = customToken || useAuthStore.getState().accessToken;
    const headers: Record<string, string> = {};

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers,
      body: formData,
    });

    return handleResponse(response);
  },

  auth: {
    login: (data: { username: string; password: string }) =>
      apiClient.post("/Authentication/login", data),

    verifyOtp: (data: { mfaCode: string }) => {
      const encryptedData = useAuthStore.getState().tempData;
      if (!encryptedData) {
        throw new Error("Missing encrypted data");
      }
      return apiClient.post(
        "/Authentication/mfa-verification",
        data,
        encryptedData
      );
    },
    forgotPassowrd: (data: { email: string }) =>
      apiClient.post("/Authentication/forgot-password", data),
    resetPassowrd: (data: {
      code: string | null;
      newPassword: string | null;
    }) => apiClient.post("/Authentication/reset-password", data),
    getLoggedInUser: () => apiClient.get("/Authentication/me"),
  },

  organizations: {
    getAll: (params?: Record<string, any>) =>
      apiClient.get("/Organizations", params),
    getActive: (params?: Record<string, any>) =>
      apiClient.get("/Organizations/active-organizations", params),
    getInactive: (params?: Record<string, any>) =>
      apiClient.get("/Organizations/inactive-organizations", params),
    exportFile: async (params: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/Organizations", params, "", "Organizations");
    },
    getSummary: () => apiClient.get("/Organizations/summary"),
    getById: (organizationId: string) =>
      apiClient.get(`/Organizations/${organizationId}`),
    toggleStatus: (organizationId: string, params?: Record<string, any>) =>
      apiClient.put(
        `/Organizations/activate-deactivate/${organizationId}`,
        {},
        params
      ),
    getOrganizationBalances: (organizationId: Record<string, any>) =>
      apiClient.get(`/Organizations/balances`, organizationId),
  },
  customers: {
    getAll: (params?: Record<string, any>) =>
      apiClient.get(`/Customers`, params),
    getCorporateCustomers: async (params?: Record<string, any>) => {
      // For now, only use mock data for corporate customers
      return await mockCorporateCustomersAPI.getCorporateCustomers(params);
    },
    getCorporateCustomerById: async (customerId: string) => {
      // For now, only use mock data for corporate customer by ID
      return await mockCorporateCustomersAPI.getCorporateCustomerById(
        customerId
      );
    },
    exportAllCustomers: async (params: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/Customers", params, "", "Customers");
    },
    exportCorporateCustomers: async (params: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      // For now, only use mock data for corporate customers export
      return await mockCorporateCustomersAPI.exportCorporateCustomers(params);
    },
    getSummary: () => apiClient.get("/Customers/summary"),
    getById: (customersId: string) =>
      apiClient.get(`/Customers/${customersId}`),
    getOrganizationCustomers: ({ organizationId, params }: any) =>
      apiClient.get(`/Customers/organization/${organizationId}`, params),

    exportOrganizationCustomers: async (params: any) => {
      const {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        organizationId,
        fileType,
      } = params;
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        `/Customers/organization/${organizationId}`,
        { Page, PageSize, StartDate, EndDate, Search, fileType },
        "",
        "Customers"
      );
    },
    deactivateCustomer: (customerId: string) =>
      apiClient.put(`/Customers/deactivate/${customerId}`),
    activateCustomer: (customerId: string) =>
      apiClient.put(`/Customers/activate/${customerId}`),
    createModificationRequest: (data: {
      message: string;
      customerId: string;
    }) => apiClient.post(`/ModificationRequests`, data),
    getModificationRequests: (
      customerId: string,
      params?: Record<string, any>
    ) => apiClient.get(`/ModificationRequests/customer/${customerId}`, params),
    approveCorporateCustomer: (customerId: string) =>
      apiClient.patch(`/Customers/approve-corporate`, { customerId }),
    verifyDirectorKyc: (directorId: string, verificationType: string) =>
      apiClient.patch(
        `/Customers/verify-director-kyc`,
        {},
        { directorId, verificationType }
      ),
  },
  charges: {
    getAll: (params?: Record<string, any>) =>
      apiClient.get(`/Wallets/charges-transactions`, params),
    getChargesType: (params?: Record<string, any>) =>
      apiClient.get(`/Charges/chargeTypes`, params),
    getServiceNames: (params?: Record<string, any>) =>
      apiClient.get(`/Charges/serviceNames`, params),
    getOrganizationCharges: ({ organizationId, params }: any) =>
      apiClient.get(`/Charges/charges/${organizationId}`, params),
    exportAllCharges: async (params: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/Wallets/charges-transactions",
        params,
        "",
        "Charges"
      );
    },

    addCharges: (data: Record<string, any>) =>
      apiClient.post("/Charges/addCharge", data),
    editCharges: (data: Record<string, any>) =>
      apiClient.post("/Charges/addCharge", data),
    activateCharges: (
      organizationId: string,
      serviceName: string,
      isActive: boolean
    ) =>
      apiClient.get(`/Charges/activate/${organizationId}/${serviceName}`, {
        isActive,
      }),
    deleteCharges: (organizationId: string, serviceName: string) =>
      apiClient.delete(`/Charges/delete/${organizationId}/${serviceName}`),
  },

  pos: {
    getAllDevices: (params?: Record<string, any>) =>
      apiClient.get(`/POS/devices`, params),
    getDeviceById: (deviceId: string) =>
      apiClient.get(`/POS/devices/${deviceId}`),
    getDeviceTransactions: (deviceId: string, params?: Record<string, any>) =>
      apiClient.get(`/POS/devices/${deviceId}/transactions`, params),
    getUnassignedDevices: (params?: Record<string, any>) =>
      apiClient.get(`/POS/unassigned-devices`, params),
    getAssignedDevices: (params?: Record<string, any>) =>
      apiClient.get(`/POS/assigned-devices`, params),
    getPOSRequests: (params?: Record<string, any>) =>
      apiClient.get(`/POS/pos-requests`, params),
    getDeviceOverview: () => apiClient.get(`/Pos/pos-counts`),
    registerDevice: (data: Record<string, any>) =>
      apiClient.post("/POS/register-device", data),
    batchRegisterDevices: (formData: FormData) =>
      apiClient.postFormData("/POS/register-devices", formData),
    assignDevice: (deviceId: string, data: Record<string, any>) =>
      apiClient.put(`/POS/devices/${deviceId}/assign`, data),
    assignDeviceToRequest: (data: Record<string, any>) =>
      apiClient.post("/Pos/assign-device", data),
    unassignDevice: (deviceId: string) =>
      apiClient.put(`/POS/devices/${deviceId}/unassign`),
    updatePOSRequestStatus: (data: {
      organizationId: string;
      status: number;
      accountNumber: string;
    }) => apiClient.patch("/Pos/update-status", data),
    getAssignedPOSDetails: (accountNumber: string) =>
      apiClient.get(`/Pos/assigned-pos/${accountNumber}`),
    exportDevices: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/POS/devices", params, "", "POS Devices");
    },
    exportUnassignedDevices: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/POS/unassigned-devices",
        params,
        "",
        "Unassigned POS Devices"
      );
    },
    exportAssignedDevices: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/POS/assigned-devices",
        params,
        "",
        "Assigned POS Devices"
      );
    },
    exportPOSRequests: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/POS/pos-requests", params, "", "POS Requests");
    },
  },

  transactions: {
    getAll: (params?: Record<string, any>) =>
      apiClient.get(`/Transactions`, params),
    exportAllTransactions: async (params?: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(`/Transactions/`, params, "", "Transactions");
    },
    getById: (transactionId: string | undefined) =>
      apiClient.get(`/Transactions/${transactionId}`),
    getCustomersTransactions: (customerId: string) =>
      apiClient.get(`/Transactions/customer/${customerId}`),

    getOrganizationTransactions: ({ organizationId, params }: any) =>
      apiClient.get(`/Transactions/organization/${organizationId}`, params),
    getWalletTransactions: ({ walletId, params }: any) =>
      apiClient.get(`/Transactions/wallet/${walletId}`, params),
    getCustomerTransactions: ({ customerId, params }: any) =>
      apiClient.get(`/Transactions/customer/${customerId}`, params),
    exportCustomerTransactions: async (params: any) => {
      const {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        customerId,
        fileType,
      } = params;
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        `/Transactions/customer/${customerId}`,
        { Page, PageSize, StartDate, EndDate, Search, fileType },
        "",
        "Transactions"
      );
    },
    exportOrganizationTransactions: async (params: any) => {
      const {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        organizationId,
        fileType,
        IsInflow,
      } = params;
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        `/Transactions/organization/${organizationId}`,
        { Page, PageSize, StartDate, EndDate, Search, fileType, IsInflow },
        "",
        "Organisation Transactions"
      );
    },
    exportWalletTransactions: async (params: any) => {
      const {
        Page,
        PageSize,
        StartDate,
        EndDate,
        Search,
        walletId,
        IsInflow,
        fileType,
      } = params;
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        `/Transactions/wallet/${walletId}`,
        { Page, PageSize, StartDate, EndDate, Search, IsInflow, fileType },
        "",
        "Wallet Transactions"
      );
    },
  },

  transactionsMonitoring: {
    getPayoutsTotal: (params: Record<string, any>) =>
      apiClient.get(
        `/Monitoring/payouts/total${buildQueryString({ date: params.date })}`
      ),

    getInflowsTotal: (params: Record<string, any>) =>
      apiClient.get(
        `/Monitoring/inflows/total${buildQueryString({ date: params.date })}`
      ),

    getDebitCardsTotal: (params: Record<string, any>) =>
      apiClient.get(
        `/Monitoring/cards/total${buildQueryString({ date: params.date })}`
      ),

    getAllPayouts: async (params: Record<string | number, any>) => {
      const { date, search, page, pageSize, fileType } = params;
      const queryString = buildQueryString({
        date,
        search,
        page,
        pageSize,
        fileType,
      });

      const response = await fetch(
        `${API_BASE_URL}/Monitoring/payouts${queryString}`,
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (fileType) {
        return response;
      }

      return await response.json();
    },

    // getAllSuccessfulInflows: (params: Record<string | number, any>) =>
    //   apiClient.get(
    //     `/Monitoring/inflows/successful${buildQueryString({
    //       date: params.date,
    //       search: params.search,
    //       page: params.page,
    //       pageSize: params.pageSize,
    //       fileType: params.fileType,
    //     })}`
    //   ),

    getAllSuccessfulInflows: async (params: Record<string | number, any>) => {
      const { date, search, page, pageSize, fileType } = params;
      const queryString = buildQueryString({
        date,
        search,
        page,
        pageSize,
        fileType,
      });

      const response = await fetch(
        `${API_BASE_URL}/Monitoring/inflows/successful${queryString}`,
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      // 🧠 If export is requested, return the raw Response
      if (fileType) {
        return response;
      }

      // Otherwise, return parsed JSON as usual
      return await response.json();
    },

    getAllCardTransactions: async (params: Record<string | number, any>) => {
      const { date, search, page, pageSize, fileType } = params;
      const queryString = buildQueryString({
        date,
        search,
        page,
        pageSize,
        fileType,
      });

      const response = await fetch(
        `${API_BASE_URL}/Monitoring/cards/transactions${queryString}`,
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (fileType) {
        return response;
      }

      return await response.json();
    },

    getInflowsById: (transactionId: string | undefined) =>
      apiClient.get(`/Monitoring/inflows/${transactionId}`),

    getPayoutsById: (transactionId: string | undefined) =>
      apiClient.get(`/Monitoring/payouts/${transactionId}`),

    getDebitCardById: (transactionId: string | undefined) =>
      apiClient.get(`/Monitoring/cards/${transactionId}`),
  },

  files: {
    getOrganizationFiles: ({ organizationId, params }: any) =>
      apiClient.get(`/Organizations/${organizationId}/files`, params),
    getBusinessDirectorFiles: ({ organizationId, params }: any) =>
      apiClient.get(
        `/Organizations/${organizationId}/business-director-files`,
        params
      ),
    approveFiles: (organizationId: string, data?: Record<string, any>) =>
      apiClient.put(`/Organizations/${organizationId}/approve-files`, data),
    approveBusinessName: (organizationId: string, data?: Record<string, any>) =>
      apiClient.put(
        `/Organizations/${organizationId}/approve-businessShortName`,
        data
      ),
  },
  wallets: {
    getAll: (params?: Record<string, any>) => apiClient.get(`/Wallets`, params),
    getById: (walletId: string | undefined) =>
      apiClient.get(`/Wallets/wallet/${walletId}`),
    getRestrictionTypes: () =>
      apiClient.get(`/Wallets/restriction-types
`),
    exportAllWallets: async (params?: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(`/Wallets`, params, "", "Wallets");
    },
    exportOrganizationWallets: async (params?: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        `/Wallets/${params.organizationId}`,
        params,
        "",
        "Wallets"
      );
    },
    getOrganizationWallets: ({ organizationId, params }: any) =>
      apiClient.get(`/Organizations/org-wallets/${organizationId}`, params),
    getOrganizationCustomerWallets: ({ organizationId, params }: any) =>
      apiClient.get(`/Wallets/${organizationId}`, params),
    getCustomerWallets: ({ customerId, params }: any) =>
      apiClient.get(`/Wallets/${customerId}/wallets`, params),
    closeWallet: (walletId: string) =>
      apiClient.post(`/Wallets/close-wallet/${walletId}`),
    unrestrictWallet: (walletId: string) =>
      apiClient.post(`/Wallets/remove-wallet-restriction/${walletId}`),
    openWallet: (walletId: string) =>
      apiClient.post(`/Wallets/open-wallet/${walletId}`),
    restrictWallet: (walletId: string, params: any) =>
      apiClient.post(
        `/Wallets/restrict-wallet/${walletId}?restrictWalletId=${params.restrictWalletId}`,
        params
      ),
  },

  users: {
    getAll: (params?: Record<string, any>) => apiClient.get(`/Users`, params),
    getById: (userId: string | undefined) => apiClient.get(`/Users/${userId}`),
    getRoleUsers: (roleId: string | undefined) =>
      apiClient.get(`/Users/roleUsers/${roleId}`),
    activateDeactivateCustomer: ({
      memberId,
      activate,
    }: {
      memberId: string | undefined;
      activate: boolean;
    }) => apiClient.put(`/Users/activateDeactivate/${memberId}/${activate}`),
    inviteMember: (data: Record<string, any>) =>
      apiClient.post("/Users/direct-invite", data),
    getUsersActivityLogs: (params?: Record<string, any>) =>
      apiClient.get(`/Users/user-activity-logs`, params),
    getUserActivityById: (params: Record<string, any>) =>
      apiClient.get(`/Users/user-activity/${params.id}`, params),
    exportAuditLogs: async (params?: Record<string, any>) => {
      if (!params?.fileExt) {
        throw new Error("fileExt (csv or xlsx) must be specified for export.");
      }
      return apiClient.get(
        `/Users/user-activity-logs`,
        params,
        "",
        "AuditLogs"
      );
    },
  },

  roles: {
    getAll: (params?: Record<string, any>) =>
      apiClient.get(`/Roles/roles`, params),
    getPermissions: (params?: Record<string, any>) =>
      apiClient.get(`/Roles/permissions`, params),
    getById: (roleId: string | undefined) => apiClient.get(`/Roles/${roleId}`),
    addRole: (data: Record<string, any>) => apiClient.post("/Roles/role", data),
    editRole: (id: string, data: Record<string, any>) =>
      apiClient.put(`/Roles/role/${id}`, data),
  },

  kyc: {
    getAll: (params?: Record<string, any>) => apiClient.get("/Kyc", params),

    exportFile: async (params: Record<string, any>) => {
      if (!params?.fileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/Kyc", params, "", "KYC");
    },

    getSummary: () => apiClient.get("/Kyc/summary"),

    getById: (kycId: string) => apiClient.get(`/Kyc/${kycId}`),

    approve: (kycId: string) => apiClient.put(`/Kyc/approve/${kycId}`),

    reject: (kycId: string) => apiClient.put(`/Kyc/reject/${kycId}`),

    toggleStatus: (kycId: string, params?: Record<string, any>) =>
      apiClient.put(`/Kyc/activate-deactivate/${kycId}`, {}, params),

    getKycDocument: (kycId: string) => apiClient.get(`/Kyc/documents/${kycId}`),
  },

  cards: {
    inviteCardUser: (data: { email: string; organizationId: string }) =>
      apiClient.post("/Cards/card-invite", data),
    resendCardInvite: (email: string) =>
      apiClient.post(`/Cards/resend-invite/${email}`, {}),
    getAll: (params?: Record<string, any>) => apiClient.get("/Cards", params),
    getCardOrganizations: (params?: Record<string, any>) =>
      apiClient.get("/Cards/card-organization", params),
    getCardList: (params?: Record<string, any>) =>
      apiClient.get("/Cards/card-list", params),
    getCardCount: (organizationId: string) =>
      apiClient.get("/Cards/card-count", { organizationId }),
    getCardRequests: (params?: Record<string, any>) =>
      apiClient.get("/Cards/card-requests", params),
    getCardRequestDetails: (id: string) =>
      apiClient.get("/Cards/card-request", { id }),
    updateCardRequestStatus: (data: {
      requestId: string;
      status: string;
      comments: string;
    }) => apiClient.patch("/Cards/update-request", data),
    blockCard: (data: {
      organizationId: string;
      cardNumber: string;
      accountNumber: string;
    }) => apiClient.post("/Cards/block", data),
    getBulkRequests: (params?: Record<string, any>) =>
      apiClient.get("/Cards/bulk-requests", params),
    getBlockedCards: (params?: Record<string, any>) =>
      apiClient.get("/Cards/blocked-cards", params),
    getAuditLogs: (params?: Record<string, any>) =>
      apiClient.get("/Cards/audit-logs", params),

    exportCardOrganizations: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/Cards/card-organization",
        params,
        "",
        "Organization cards"
      );
    },

    exportCardList: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/Cards/card-list", params, "", "Card List");
    },
    exportCardRequests: async (params: Record<string, any>) => {
      if (!params?.FileType) {
        throw new Error(
          "fileType (csv, xlsx, or pdf) must be specified for export."
        );
      }
      return apiClient.get("/Cards/card-requests", params, "", "Card Requests");
    },
  },

  dashboard: {
    getTopPerformingWallets: (params?: Record<string, any>) => {
      // If sortBy is provided, use the transaction volume/value endpoint
      // If sortBy is not provided, use the balance endpoint
      const endpoint = params?.sortBy
        ? "/Dashboard/top-performing-wallets-by-transaction-volume-and-value"
        : "/Dashboard/top-performing-wallets-by-balance";

      return apiClient.get(endpoint, params);
    },

    getTopOrganizations: (params?: Record<string, any>) =>
      apiClient.get(
        "/Dashboard/top-performing-organizations-by-wallet-count",
        params
      ),

    getWalletBalanceOverview: () =>
      apiClient.get("/Dashboard/wallet-balance-overview"),

    getDashboardOverview: ({
      startDate,
      endDate,
    }: {
      startDate: string | null;
      endDate: string | null;
    }) => {
      const query = buildQueryString({ startDate, endDate });
      return apiClient.get(`/Dashboard/dashboard-overview${query}`);
    },

    getOrganizationStats: ({
      startDate,
      endDate,
    }: {
      startDate: string | null;
      endDate: string | null;
    }) => {
      const query = buildQueryString({ startDate, endDate });
      return apiClient.get(`/Dashboard/organization-dashboard${query}`);
    },

    getDashboardAnalytics: () => {
      return apiClient.get(`/Dashboard/analytics`);
    },

    getOrganizationMetrics: ({
      startDate,
      endDate,
    }: {
      startDate: string | null;
      endDate: string | null;
    }) => {
      const query = buildQueryString({ startDate, endDate });
      return apiClient.get(`/Dashboard/organization-metrics${query}`);
    },

    getTransactionMetrics: ({
      startDate,
      endDate,
    }: {
      startDate: string | null;
      endDate: string | null;
    }) => {
      const query = buildQueryString({ startDate, endDate });
      return apiClient.get(`/Dashboard/transaction-metrics${query}`);
    },

    getOverviewMetrics: ({
      startDate,
      endDate,
    }: {
      startDate: string | null;
      endDate: string | null;
    }) => {
      const query = buildQueryString({ startDate, endDate });
      return apiClient.get(`/Dashboard/metrics${query}`);
    },
  },

  organizationAnalysis: {
    getWeekWeekWalletCount: (organizationId: string) =>
      apiClient.get("/Dashboard/week-week-wallet-count", { organizationId }),
  },

  cashback: {
    getConfigs: (params?: Record<string, any>) =>
      apiClient.get("/Cashback/configs", params),
    getConfigById: (id: string, params?: Record<string, any>) =>
      apiClient.get(`/Cashback/configs/${id}`, params),
    getTransactions: (params?: Record<string, any>) =>
      apiClient.get("/Cashback/transactions", params),
    exportConfigs: async (params: Record<string, any>) => {
      if (!params?.FileType && !params?.fileType) {
        throw new Error(
          "FileType (csv, xlsx, xls, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/Cashback/configs",
        params,
        "",
        "Cashback_Configurations"
      );
    },
    exportTransactions: async (params: Record<string, any>) => {
      if (!params?.FileType && !params?.fileType) {
        throw new Error(
          "FileType (csv, xlsx, xls, or pdf) must be specified for export."
        );
      }
      return apiClient.get(
        "/Cashback/transactions",
        params,
        "",
        "Cashback_Transactions"
      );
    },
  },

  // Payout Accounts
  payoutAccounts: {
    // GET /api/PayoutAccounts with filters and pagination
    getAll: (params?: Record<string, any>) =>
      apiClient.get("/PayoutAccounts", params),
    // Get payout account by ID
    getById: (id: string) => apiClient.get(`/PayoutAccounts/${id}`),
    // Update payout account status (Approve/Reject)
    // PATCH /api/PayoutAccounts/{payoutAccountId}/status
    updateStatus: (
      payoutAccountId: string,
      data: { status: string; rejectionReason?: string }
    ) => apiClient.patch(`/PayoutAccounts/${payoutAccountId}/status`, data),
    // create: (data: Record<string, any>) => apiClient.post("/PayoutAccounts", data),
    // update: (id: string, data: Record<string, any>) => apiClient.put(`/PayoutAccounts/${id}`, data),
  },
};
