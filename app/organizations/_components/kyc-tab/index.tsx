import UserIcon from "@/app/assets/svgs/UserIcon";
import CustomerDetailModal from "@/components/modal/customer-detail-modal";
import DeactivateModal from "@/components/modal/deactivate-modal";
import OverviewGrid from "@/components/overview-grid";
import { AllKycTable } from "@/components/tables/kyc-table/all-kyc-table";
import { getCustomersColumnsTwo } from "@/components/tables/customers-table/customers-table-column-two";
import { useCustomers, useDeactivateCustomer } from "@/hooks/use-customers";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import routesPath from "@/utils/routes";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getKycColumns } from "@/components/tables/kyc-table/kyc-table-column";
import CustomerDetailsModal from "./customer-detail-modal";
import RejectKycModal from "./reject-kyc-modal";
import ApproveKycModal from "./approve-kyc-modal";
import { useKycList } from "@/hooks/use-kyc";
import { useGetLoggedInUser } from "@/hooks/use-auth";

const { CUSTOMERS_ROUTE } = routesPath;

const TABS: Dictionary = {
  all: "all",
  pending: "pending",
  rejected: "rejected",
  approved: "approved",
};

interface MapKycDataProps {
  id: number;
  customerName: string;
  organisation: string;
  submittedAt: Date;
  kycTier: string;
}

interface SummaryDataProps {
  activeOrganizations: number;
  inactiveOrganizations: number;
  newOrganizations: number;
  totalOrganizations: number;
}

interface CustomerTabProps {
  setIsModalOpen: (item: boolean) => void;
  isModalOpen: boolean;
}

const KycTab = ({ setIsModalOpen, isModalOpen }: CustomerTabProps) => {
  const searchParams = useSearchParams();
  const { user } = useGetLoggedInUser();

  const ui = searchParams.get("ui");
  const router = useRouter();

  // Direct permission checking with wildcard support
  const permissionsArray = user?.data?.permissions.split(",");
  const normalizedPermissionsArray = permissionsArray.map((item: string) => item.toLowerCase());
  
  // Check for wildcard permission first
  const hasWildcardPermission = normalizedPermissionsArray.includes("*");
  
  // Check if user has permission to view customers (KYC is part of customers)
  const viewCustomersPermission = "Customers.GetCustomersOverview.read";
  const canViewCustomers = hasWildcardPermission || normalizedPermissionsArray.includes(viewCustomersPermission.toLowerCase());

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [openReject, setOpenReject] = useState(false);
  const [openApprove, setOpenApprove] = useState(false);
  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [tab, setTab] = useState<any>(TABS.all);

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  // Only call the KYC endpoint if user has permission
  const { kycList, isLoading, error } = useKycList();
  //   {
  //   Page: page,
  //   PageSize: pageSize,
  //   StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
  //   EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
  //   Search: search,
  //   status: status,
  // }

  const {
    deactivateCustomer,
    isLoading: isLoadingDeactivate,
    isSuccess,
  } = useDeactivateCustomer();

  const [searchValue, setSearchValue] = useState(search);
  const [openCustomerModal, setOpenCustomerModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [dropdownItem, setDropdownItem] = useState({ status: "", id: "" });

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.customers.exportAllCustomers({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        fileType,
      });
      toast.success("Download started");
    } catch (err) {
      console.log(err);
      toast.error("Failed to export file");
    }
  };

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setSearchValue(e.target.value);
    setPage("1");
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, setSearch]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const mapCustomersData = useMemo(
    () =>
      kycList
        ? kycList?.map((item: MapKycDataProps, idx: number) => {
            return {
              id: item.id,
              no: idx,
              customerName: item.customerName,
              organisation: item.organisation,
              submittedAt:
                moment(item.submittedAt).format("DD MMM. YYYY hh:mma") ?? "-",
              kycTier: item.kycTier,
            };
          })
        : [],
    [kycList]
  );

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View customer",
      value: "view",
      onClick: (item: Dictionary) => {
        setOpenCustomerModal(true);
        setCustomerId(item.id);
      },
    },
    {
      id: 2,
      title: "Deactivate customer",
      value: "deactivate",
      onClick: (item: Dictionary) => {
        setIsModalOpen(true);
        setCustomerId(item.id);
      },
    },
  ];

  useEffect(() => {
    // setIsInflow(tab === "all" ? "" : tab === "inflow" ? true : false);
  }, [tab]);

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const columns = useMemo(
    () =>
      getKycColumns({
        moreDropdownMenu,
        setDropdownItem,
      }),
    []
  );

  const tableData = {
    data: mapCustomersData || [],
    onSearch: onSearch,
    setPage,
    // setTable: setTable,
    // query: query,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: kycList?.data?.totalPages,
    itemsCount: kycList?.data?.totalCount,
    currentPage: kycList?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    onTabChange,
    TABS,
    tab,
  };

  return (
    <div>
      <RejectKycModal
        title="Reject KYC Request?"
        open={openReject}
        onOpenChange={setOpenReject}
      />
      <ApproveKycModal
        title="Approve KYC Submission?"
        open={openApprove}
        onOpenChange={setOpenApprove}
      />
      <CustomerDetailsModal
        onOpenChange={setOpenCustomerModal}
        open={openCustomerModal}
        setOpenReject={setOpenReject}
        setOpenApprove={setOpenApprove}
      />
      {canViewCustomers && <AllKycTable tableData={tableData} columns={columns} />}
    </div>
  );
};

export default KycTab;
