"use client";
import OverviewGrid from "@/components/overview-grid";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { AllCustomersTable } from "@/components/tables/customers-table/all-customers-table";
import {
  useActivateCustomer,
  useCustomers,
  useDeactivateCustomer,
} from "@/hooks/use-customers";
import { useQueryState } from "nuqs";
import moment from "moment";
import UserIcon from "@/app/assets/svgs/UserIcon";
import { getCustomersColumnsTwo } from "@/components/tables/customers-table/customers-table-column-two";
import { getCorporateCustomersColumns } from "@/components/tables/customers-table/corporate-customers-table-column";
import { CustomTab } from "@/components/tab/custom-tab";
import DeactivateModal from "@/components/modal/deactivate-modal";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { toast } from "sonner";
import CustomerDetailModal from "@/components/modal/customer-detail-modal";

const { CUSTOMERS_ROUTE } = routesPath;

// Customer type tabs constant
const CUSTOMER_TABS = {
  individual: "individual",
  corporate: "corporate",
};

interface MapCustomerDataProps {
  id: number;
  userId: string;
  customerName: string;
  organization: string;
  dateJoined: string;
  isActive: boolean;
}

interface organizationDataProps {
  noOfInactiveCustomers: number;
  noOfCustomers: number;
  noOfActiveCustomers: number;
  todaysCustomers: number;
}

interface CustomersProps {
  organizationData: organizationDataProps;
  isLoading: boolean;
}

const Customers = ({
  organizationData,
  isLoading: isLoadingOrganizationData,
}: CustomersProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);

  // Customer type state using usequerystate
  const [customerType, setCustomerType] = useQueryState("customerType", {
    defaultValue: CUSTOMER_TABS.individual,
  });

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  // Use unified customers API with CustomerType and OrganizationId parameters
  const {
    customers,
    summary,
    isLoading,
    error,
    refetch: refetchCustomers,
  } = useCustomers({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    status: status,
    CustomerType:
      customerType === CUSTOMER_TABS.corporate ? "Corporate" : "Individual",
    OrganizationId: organizationId, // Always include OrganizationId for organization-specific filtering
  });

  // isLoading is now provided by the unified useCustomers hook

  const {
    deactivateCustomer,
    isLoading: isLoadingDeactivate,
    isSuccess,
  } = useDeactivateCustomer();

  const {
    activateCustomer,
    isLoading: isLoadingAactivate,
    isSuccess: isSuccessActivate,
  } = useActivateCustomer();

  const [searchValue, setSearchValue] = useState(search);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openCustomerModal, setOpenCustomerModal] = useState(false);
  const [customerId, setCustomerId] = useState("");
  const [dropdownItem, setDropdownItem] = useState({ status: "", id: "" });
  const [isExporting, setIsExporting] = useState(false);

  const handleDeactivate = () => {
    // Handle deactivation logic here

    if (dropdownItem.status === "Active") {
      deactivateCustomer(customerId);
    } else {
      activateCustomer(customerId);
    }
  };

  const handleExport = async (fileType: FileTypeProps) => {
    setIsExporting(true);
    try {
      await apiClient.customers.exportAllCustomers({
        Page: page,
        PageSize: pageSize,
        StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
        EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
        Search: search,
        status: status,
        CustomerType:
          customerType === CUSTOMER_TABS.corporate ? "Corporate" : "Individual",
        OrganizationId: organizationId, // Always include OrganizationId for organization-specific filtering
        fileType,
      });
      toast.success("Download started");
    } catch (err) {
      console.log(err);
      toast.error("Failed to export file");
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    if (isSuccess || isSuccessActivate) {
      setIsModalOpen(false);
      refetchCustomers();
    }
  }, [isSuccess, isSuccessActivate]);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const onTabChange = (value: SetStateAction<string>) => {
    setCustomerType(value as string);
  };

  const mapCustomersData = useMemo(
    () =>
      customers && customers?.data?.data
        ? customers?.data?.data?.map((item: any, index: number) => {
            if (customerType === CUSTOMER_TABS.corporate) {
              // Corporate customer mapping
              return {
                id: item.userId || item.id,
                no: index + 1,
                businessName: item.corporateName,
                organisation: item.organization || item.organisation,
                rcNumber: item.rcNumber || "--",
                isActive: item.isActive,
                dateSubmitted:
                  moment(item.dateSubmitted || item.dateJoined).format(
                    "DD MMM. YYYY hh:mma"
                  ) ?? "-",
                approvalReference: item.approvalReference || "--",
                status: item.status || (item.isActive ? "Approved" : "Pending"),
              };
            } else {
              // Individual customer mapping
              return {
                id: item.id,
                userId: item.userId,
                customerName: item.customerName,
                organisation: item.organization,
                dateJoined:
                  moment(item.dateJoined).format("DD MMM. YYYY hh:mma") ?? "-",
                status: item.isActive ? "Active" : "Inactive",
              };
            }
          })
        : [],
    [customers, customerType]
  );

  // Corporate customers data is now handled in mapCustomersData above

  const formattedOrganizationSummaryData = useMemo(() => {
    return [
      {
        label: "Total Users",
        value: organizationData?.noOfCustomers,
        color: "text-purple-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#725AC1",
        icon: <UserIcon color="#725AC1" />,
      },
      {
        label: "Active Users",
        value: organizationData?.noOfActiveCustomers,
        color: "text-green-500",
        bg: "bg-[#EBF8EB]",
        iconColor: "#34B53A",
        icon: <UserIcon color="#34B53A" />,
      },
      {
        label: "Inactive Users",
        value: organizationData?.noOfInactiveCustomers,
        color: "text-gray-500",
        bg: "bg-[#EDEEF1]",
        iconColor: "#47536C",
        icon: <UserIcon color="#47536C" />,
      },
      {
        label: "New Users",
        value: organizationData?.todaysCustomers,
        color: "text-yellow-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#4D1414",
        icon: <UserIcon color="#4D1414" />,
      },
    ];
  }, [organizationData, customers, customerType]);

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title:
        customerType === CUSTOMER_TABS.corporate
          ? "View Details"
          : "View customer",
      value: "view",
      onClick: (item: Dictionary) => {
        if (customerType === CUSTOMER_TABS.corporate) {
          router.push(`/organizations/corporate-customers/${item.id}`);
        } else {
          setOpenCustomerModal(true);
          setCustomerId(item.id);
        }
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

  const tableData = {
    data: mapCustomersData || [],
    onSearch: onSearch,
    setPage,
    handleExport: handleExport,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: customers?.data?.totalPages || 0,
    itemsCount: customers?.data?.totalCount || 0,
    currentPage: customers?.data?.page || 1,
    isLoading: isLoading,
    isExporting: isExporting,
    searchValue: setSearchValue,
    setSelectedRows,
    tabTitle:
      customerType === CUSTOMER_TABS.individual || !customerType
        ? "Individual Customers"
        : "Corporate Customers",
  };

  const columns = useMemo(() => {
    if (customerType === CUSTOMER_TABS.individual || !customerType) {
      return getCustomersColumnsTwo({
        moreDropdownMenu,
        setDropdownItem,
        setOpenCustomerModal,
        setCustomerId,
        setIsDeactivateModalOpen: setIsModalOpen,
        setIsActivateModalOpen: setIsModalOpen,
      });
    } else {
      return getCorporateCustomersColumns({
        moreDropdownMenu,
        setDropdownItem,
      });
    }
  }, [customerType, moreDropdownMenu, setDropdownItem]);

  return (
    <div>
      {/* Customer Type Tabs */}
      <div className="mt-8 mb-6">
        <CustomTab
          tabs={[
            {
              id: 1,
              label: "Individual Customers",
              value: CUSTOMER_TABS.individual,
            },
            {
              id: 2,
              label: "Corporate Customers",
              value: CUSTOMER_TABS.corporate,
            },
          ]}
          onTabChange={onTabChange}
          tab={customerType}
          onClick={(item: any) => setCustomerType(item)}
          className="w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
          itemClassName={
            "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none"
          }
        />
      </div>

      <OverviewGrid
        stats={formattedOrganizationSummaryData}
        loading={isLoadingOrganizationData}
      />

      <DeactivateModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirm={handleDeactivate}
        isLoading={isLoadingDeactivate || isLoadingAactivate}
        status={dropdownItem.status}
      />
      <CustomerDetailModal
        setOpen={setOpenCustomerModal}
        open={openCustomerModal}
        customerId={customerId}
      />
      <AllCustomersTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Customers;
