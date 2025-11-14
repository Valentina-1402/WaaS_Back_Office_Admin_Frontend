export interface CorporateCustomer {
  id: string;
  businessName: string;
  customerName?: string;
  organization?: string;
  organisation?: string;
  rcNumber: string;
  dateSubmitted?: string;
  dateJoined?: string;
  approvalReference?: string;
  status: "approved" | "pending" | "modification required";
  isActive: boolean;
  created: string;
  customerId: string;
  industry: string;
  tinNumber: string;
  businessAddress: string;
  businessPhone: string;
  businessEmail: string;
  website: string;
  annualRevenue: string;
  employee: string;
  businessRegistrationDate: string;
  businessType: string;
  directors: Director[];
  documents: Document[];
}

export interface Director {
  id: string;
  fullName: string;
  bvn: string;
  nin: string;
  address: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
}

export interface Document {
  id: string;
  fileName: string;
  type: string;
  uploadedBy: string;
  dateUploaded: string;
  url: string;
}

// Mock corporate customers data
export const mockCorporateCustomers: CorporateCustomer[] = [
  {
    id: "corp_001",
    businessName: "Dangote Industries Limited",
    organization: "Dangote Group",
    rcNumber: "RC123456",
    dateSubmitted: "2023-11-09T11:59:00Z",
    approvalReference: "REF-2023-001",
    status: "pending",
    isActive: true,
    created: "2023-11-09T11:59:00Z",
    customerId: "corp_3fa85f64-5717-4562-b3fc-2c963f66afa6",
    industry: "Manufacturing",
    tinNumber: "12345678-0001",
    businessAddress: "1 Alfred Rewane Road, Lagos, Lagos",
    businessPhone: "+2341234567890",
    businessEmail: "info@dangoteindustries.com",
    website: "https://www.dangoteindustries.com",
    annualRevenue: "NGN 853,769,708.96",
    employee: "1,500",
    businessRegistrationDate: "2020-01-15",
    businessType: "Limited Liability Company",
    directors: [
      {
        id: "dir_001",
        fullName: "Aliko Jessica Dangote",
        bvn: "*******",
        nin: "*******",
        address: "1 Banana Island Road, Lagos, Lagos, 100222",
        email: "info@dangot...",
        phone: "+23412345...",
        dateOfBirth: "09 Nov. 2023 11:59am",
        nationality: "Nigerian",
      },
      {
        id: "dir_002",
        fullName: "Aliko Jessica Dangote",
        bvn: "*******",
        nin: "*******",
        address: "1 Banana Island Road, Lagos, Lagos, 100222",
        email: "info@dangot...",
        phone: "+23412345...",
        dateOfBirth: "09 Nov. 2023 11:59am",
        nationality: "Nigerian",
      },
      {
        id: "dir_003",
        fullName: "Aliko Jessica Dangote",
        bvn: "*******",
        nin: "*******",
        address: "1 Banana Island Road, Lagos, Lagos, 100222",
        email: "info@dangot...",
        phone: "+23412345...",
        dateOfBirth: "09 Nov. 2023 11:59am",
        nationality: "Nigerian",
      },
      {
        id: "dir_004",
        fullName: "-----",
        bvn: "-----",
        nin: "-----",
        address: "-----",
        email: "-----",
        phone: "-----",
        dateOfBirth: "-----",
        nationality: "-----",
      },
      {
        id: "dir_005",
        fullName: "Aliko",
        bvn: "*******",
        nin: "*******",
        address: "1 Banana Island Road, Lagos, Lagos, 100222",
        email: "info@dangot...",
        phone: "+23412345...",
        dateOfBirth: "09 Nov. 2023 11:59am",
        nationality: "Nigerian",
      },
      {
        id: "dir_006",
        fullName: "Aliko Jessica Dangote",
        bvn: "*******",
        nin: "*******",
        address: "1 Banana Island Road, Lagos, Lagos, 100222",
        email: "info@dangot...",
        phone: "+23412345...",
        dateOfBirth: "09 Nov. 2023 11:59am",
        nationality: "Nigerian",
      },
    ],
    documents: [
      {
        id: "doc_001",
        fileName: "Certificate of Incorporation",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-11-09T11:59:00Z",
        url: "/documents/certificate.pdf",
      },
      {
        id: "doc_002",
        fileName: "Tax Clearance Certificate",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-11-09T11:59:00Z",
        url: "/documents/tax-clearance.pdf",
      },
    ],
  },
  {
    id: "corp_002",
    businessName: "MTN Nigeria Communications",
    organization: "MTN Group",
    rcNumber: "RC789012",
    dateSubmitted: "2023-10-15T10:30:00Z",
    approvalReference: "REF-2023-002",
    status: "approved",
    isActive: true,
    created: "2023-10-15T10:30:00Z",
    customerId: "corp_4fa85f64-5717-4562-b3fc-2c963f66afa7",
    industry: "Telecommunications",
    tinNumber: "87654321-0002",
    businessAddress: "MTN Plaza, Falomo, Lagos",
    businessPhone: "+2349876543210",
    businessEmail: "info@mtn.com.ng",
    website: "https://www.mtn.com.ng",
    annualRevenue: "NGN 1,200,000,000.00",
    employee: "2,000",
    businessRegistrationDate: "2019-06-20",
    businessType: "Public Limited Company",
    directors: [
      {
        id: "dir_007",
        fullName: "John Smith",
        bvn: "*******",
        nin: "*******",
        address: "Victoria Island, Lagos",
        email: "john.smith@mtn...",
        phone: "+23498765...",
        dateOfBirth: "15 Oct. 2023 10:30am",
        nationality: "Nigerian",
      },
    ],
    documents: [
      {
        id: "doc_003",
        fileName: "Business License",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-10-15T10:30:00Z",
        url: "/documents/business-license.pdf",
      },
    ],
  },
  {
    id: "corp_003",
    businessName: "Access Bank Plc",
    organization: "Access Bank Group",
    rcNumber: "RC345678",
    dateSubmitted: "2023-09-20T14:15:00Z",
    approvalReference: "REF-2023-003",
    status: "modification required",
    isActive: false,
    created: "2023-09-20T14:15:00Z",
    customerId: "corp_5fa85f64-5717-4562-b3fc-2c963f66afa8",
    industry: "Banking",
    tinNumber: "11223344-0003",
    businessAddress: "Access Bank Tower, Victoria Island, Lagos",
    businessPhone: "+2345555666677",
    businessEmail: "info@accessbankplc.com",
    website: "https://www.accessbankplc.com",
    annualRevenue: "NGN 2,500,000,000.00",
    employee: "3,500",
    businessRegistrationDate: "2018-03-10",
    businessType: "Public Limited Company",
    directors: [
      {
        id: "dir_008",
        fullName: "Sarah Johnson",
        bvn: "*******",
        nin: "*******",
        address: "Ikoyi, Lagos",
        email: "sarah.johnson@access...",
        phone: "+23455556...",
        dateOfBirth: "20 Sep. 2023 2:15pm",
        nationality: "Nigerian",
      },
    ],
    documents: [
      {
        id: "doc_004",
        fileName: "Banking License",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-09-20T14:15:00Z",
        url: "/documents/banking-license.pdf",
      },
    ],
  },
  {
    id: "corp_004",
    businessName: "Nestle Nigeria Plc",
    organization: "Nestle Group",
    rcNumber: "RC901234",
    dateSubmitted: "2023-08-10T09:45:00Z",
    approvalReference: "REF-2023-004",
    status: "approved",
    isActive: true,
    created: "2023-08-10T09:45:00Z",
    customerId: "corp_6fa85f64-5717-4562-b3fc-2c963f66afa9",
    industry: "Food & Beverage",
    tinNumber: "55667788-0004",
    businessAddress: "Nestle House, Victoria Island, Lagos",
    businessPhone: "+2341111222233",
    businessEmail: "info@ng.nestle.com",
    website: "https://www.nestle.com.ng",
    annualRevenue: "NGN 800,000,000.00",
    employee: "1,200",
    businessRegistrationDate: "2021-11-05",
    businessType: "Public Limited Company",
    directors: [
      {
        id: "dir_009",
        fullName: "Michael Brown",
        bvn: "*******",
        nin: "*******",
        address: "Lekki, Lagos",
        email: "michael.brown@nestle...",
        phone: "+23411112...",
        dateOfBirth: "10 Aug. 2023 9:45am",
        nationality: "Nigerian",
      },
    ],
    documents: [
      {
        id: "doc_005",
        fileName: "Food Safety Certificate",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-08-10T09:45:00Z",
        url: "/documents/food-safety.pdf",
      },
    ],
  },
  {
    id: "corp_005",
    businessName: "Guinness Nigeria Plc",
    organization: "Diageo Group",
    rcNumber: "RC567890",
    dateSubmitted: "2023-07-25T16:20:00Z",
    approvalReference: "REF-2023-005",
    status: "pending",
    isActive: true,
    created: "2023-07-25T16:20:00Z",
    customerId: "corp_7fa85f64-5717-4562-b3fc-2c963f66afa0",
    industry: "Brewing",
    tinNumber: "99887766-0005",
    businessAddress: "Guinness House, Ikeja, Lagos",
    businessPhone: "+2344444555566",
    businessEmail: "info@guinness-nigeria.com",
    website: "https://www.guinness-nigeria.com",
    annualRevenue: "NGN 600,000,000.00",
    employee: "800",
    businessRegistrationDate: "2022-02-14",
    businessType: "Public Limited Company",
    directors: [
      {
        id: "dir_010",
        fullName: "Emily Davis",
        bvn: "*******",
        nin: "*******",
        address: "Surulere, Lagos",
        email: "emily.davis@guinness...",
        phone: "+23444445...",
        dateOfBirth: "25 Jul. 2023 4:20pm",
        nationality: "Nigerian",
      },
    ],
    documents: [
      {
        id: "doc_006",
        fileName: "Manufacturing License",
        type: "PDF",
        uploadedBy: "Admin User",
        dateUploaded: "2023-07-25T16:20:00Z",
        url: "/documents/manufacturing-license.pdf",
      },
    ],
  },
];

// Mock API functions
export const mockCorporateCustomersAPI = {
  // Get all corporate customers with pagination and filters
  getCorporateCustomers: async (params?: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const {
      Page = 1,
      PageSize = 10,
      Search = "",
      status = "",
      StartDate = "",
      EndDate = "",
    } = params || {};

    let filteredData = [...mockCorporateCustomers];

    // Apply search filter
    if (Search) {
      filteredData = filteredData.filter(
        (customer) =>
          customer.businessName.toLowerCase().includes(Search.toLowerCase()) ||
          customer.organization?.toLowerCase().includes(Search.toLowerCase()) ||
          customer.rcNumber.toLowerCase().includes(Search.toLowerCase())
      );
    }

    // Apply status filter
    if (status) {
      filteredData = filteredData.filter(
        (customer) => customer.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Apply date filters
    if (StartDate || EndDate) {
      filteredData = filteredData.filter((customer) => {
        const customerDate = new Date(
          customer.dateSubmitted || customer.created
        );
        const start = StartDate ? new Date(StartDate) : null;
        const end = EndDate ? new Date(EndDate) : null;

        if (start && end) {
          return customerDate >= start && customerDate <= end;
        } else if (start) {
          return customerDate >= start;
        } else if (end) {
          return customerDate <= end;
        }
        return true;
      });
    }

    // Calculate pagination
    const totalCount = filteredData.length;
    const totalPages = Math.ceil(totalCount / PageSize);
    const startIndex = (Page - 1) * PageSize;
    const endIndex = startIndex + PageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    return {
      data: {
        data: paginatedData,
        totalCount,
        totalPages,
        page: Page,
        pageSize: PageSize,
      },
    };
  },

  // Get corporate customer by ID
  getCorporateCustomerById: async (customerId: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const customer = mockCorporateCustomers.find((c) => c.id === customerId);

    if (!customer) {
      throw new Error("Corporate customer not found");
    }

    return {
      data: customer,
    };
  },

  // Export corporate customers
  exportCorporateCustomers: async (params: Record<string, any>) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const { fileType } = params;

    if (!fileType) {
      throw new Error("fileType (csv or xlsx) must be specified for export.");
    }

    // Simulate file download
    const blob = new Blob(
      [`Corporate Customers Export - ${fileType.toUpperCase()}`],
      {
        type:
          fileType === "csv"
            ? "text/csv"
            : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CorporateCustomers.${fileType}`;
    a.click();
    window.URL.revokeObjectURL(url);

    return { success: true, message: `Export completed for ${fileType}` };
  },
};
