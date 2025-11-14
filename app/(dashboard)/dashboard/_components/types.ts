export interface Organization {
  id: number;
  name: string;
  balance: string;
  totalWallets: number;
  newWallets: number;
  txVolume: number;
  txValue: string;
  cards: number;
  checkoutTxVol: number;
  checkoutTxValue: string;
}

export interface Customer {
  id: number;
  orgName: string;
  walletName: string;
  accountNo: string;
  balance: string;
  txVolume: number;
  txValue: string;
  dateCreated: string;
}

export interface ChartData {
  month: string;
  Inflows: number;
  Outflows: number;
}

export interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

export interface TopPerformingWallet {
  position: number;
  indexCount: number;
  organizationName: string;
  customerFullName: string | null;
  walletAccountNumber: string;
  availableBalance: number;
  ledgerBalance: number;
  walletClassType: string;
  dateJoined: string;
  walletId: string;
  walletOwnerType: string;
}

export interface TopOrganization {
  position: number;
  indexCount: number;
  organizationName: string;
  customerWalletCount: number;
  customerBalanceForOrganization: number;
  organizationId: string;
  organizationDateCreated: string;
  organizationWalletType: string;
}

export interface WalletBalanceOverview {
  totalOrganizationWalletBalance: number;
  totalCustomerWalletBalance: number;
  combinedTotalBalance: number;
  organizationWalletPercentage: number;
  customerWalletPercentage: number;
  lastCalculated: string;
}
