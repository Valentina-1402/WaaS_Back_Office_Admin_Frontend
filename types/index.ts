export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export interface DataTableFilterField<TData> {
  label: string;
  id: string | number;
  value: keyof TData;
  placeholder?: string;
  options?: Option[];
}

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
  bvn: string;
  website: string;
  wallets: WalletData[];
}

export interface WalletData {
  currency: string;
  tier: string;
  suspended: boolean;
}

export interface FileData {
  id: string;
  name: string;
  size: string;
  progress: number;
  error: boolean;
  uploaded: boolean;
  file?: File;
}

export interface CurrencyInfo {
  code: string;
  flag: string;
}

export interface POSDevice {
  id: string;
  modelNo: string;
  serialNo: string;
  organization?: {
    name: string;
    id: string;
  };
  organizationId?: string;
  cashierId?: string;
  assignmentDate?: string;
  registrationDate: string;
  status: "Assigned" | "Unassigned";
  merchantId?: string;
}

export interface POSDeviceTransaction {
  id: string;
  transactionId: string;
  amount: number;
  currency: string;
  status: string;
  date: string;
  description: string;
}

export interface CardData {
  id: string;
  organization: string;
  noOfCards: string;
  dateInvited: string;
  dateJoined: string;
  status: "Active" | "Pending" | "Sent" | "Expired";
  organizationId?: string;
  cardType?: string;
  cardLimit?: number;
  cardCurrency?: string;
}

export interface BulkRequestData {
  id: string;
  organizationId: string;
  organization: string;
  requestAmount: number;
  dateRequested: string;
  status: "Approved" | "Pending" | "Modification Requested" | "Rejected";
  currency?: string;
  requestType?: string;
  description?: string;
  deliveryLocations?: number;
  modificationMessage?: string;
  lastUpdatedBy?: string;
  lastUpdatedByUser?: string;
  comment: string;
  deliveryAddresses?: {
    streetAddress: string;
    contactPhoneNo: string;
    cardAmount: any;
    contactFullName: string;
    id: string;
    amount: number;
    contactPersonName: string;
    phoneNumber: string;
    address: string;
    city: string;
    state: string;
    attachment?: {
      name: string;
      size: string;
    };
  }[];
}

export interface BlockedCardData {
  id: string;
  fullName: string;
  accountNumber: string;
  cardPAN: string;
  cardType: "Debit Card" | "Credit Card" | "Prepaid Card";
  issueDate: string;
  expiryDate: string;
  status: "Blocked" | "Active" | "Suspended" | "Expired";
  organizationId?: string;
  reason?: string;
  blockedDate?: string;
}

export interface OrganizationCardData {
  id: string;
  fullName: string;
  accountNumber: string;
  cardPAN: string;
  cardType: "Debit Card" | "Credit Card" | "Prepaid Card";
  issueDate: string;
  expiryDate: string;
  status: "Active" | "Blocked" | "Expired" | "Suspended";
  organizationId?: string;
  organizationName?: string;
}

export interface OrganizationStats {
  totalCards: number;
  activeCards: number;
  blockedCards: number;
  monthlyActivations: number;
}
