import UserIcon from "@/app/assets/svgs/UserIcon";
import CustomerDetailModal from "@/components/modal/customer-detail-modal";
import DeactivateModal from "@/components/modal/deactivate-modal";
import OverviewGrid from "@/components/overview-grid";
import { AllCustomersTable } from "@/components/tables/customers-table/all-customers-table";
import { getCustomersColumnsTwo } from "@/components/tables/customers-table/customers-table-column-two";
import { getCorporateCustomersColumns } from "@/components/tables/customers-table/corporate-customers-table-column";
import { CustomTab } from "@/components/tab/custom-tab";
import { useGetLoggedInUser } from "@/hooks/use-auth";
import {
  useCustomers,
  useDeactivateCustomer,
  useActivateCustomer,
} from "@/hooks/use-customers";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import routesPath from "@/utils/routes";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const { CUSTOMERS_ROUTE } = routesPath;

// Customer type tabs constant
const CUSTOMER_TABS = {
  individual: "individual",
  corporate: "corporate",
};

interface TableDataProps {
  data: any[];
  pageCount: number;
  itemsCount: number;
  currentPage: number;
  table: any;
}

interface CustomerTabProps {
  isActivateModalOpen: boolean;
  setIsActivateModalOpen: (item: boolean) => void;
  isDeactivateModalOpen: boolean;
  setIsDeactivateModalOpen: (item: boolean) => void;
}

const CustomerTab = ({
  isActivateModalOpen,
  setIsActivateModalOpen,
  isDeactivateModalOpen,
  setIsDeactivateModalOpen,
}: CustomerTabProps) => {
  const searchParams = useSearchParams();
  const { user } = useGetLoggedInUser();

  const ui = searchParams.get("ui");
  const router = useRouter();

  // Customer type state using usequerystate
  const [customerType, setCustomerType] = useQueryState("customerType", {
    defaultValue: CUSTOMER_TABS.individual,
  });

  // Direct permission checking with wildcard support
  const permissionsArray = user?.data?.permissions.split(",");
  const normalizedPermissionsArray = permissionsArray.map((item: string) =>
    item.toLowerCase()
  );

  // Check for wildcard permission first
  const hasWildcardPermission = normalizedPermissionsArray.includes("*");

  // Check if user has permission to view customers
  const viewCustomersPermission = "Customers.GetCustomers.read";
  const canViewCustomers =
    hasWildcardPermission ||
    normalizedPermissionsArray.includes(viewCustomersPermission.toLowerCase());

  // Check if user has permission to view customers overview
  const viewCustomersPermissionOverview = "Customers.GetCustomersOverview.read";
  const canViewCustomersOverview =
    hasWildcardPermission ||
    normalizedPermissionsArray.includes(
      viewCustomersPermissionOverview.toLowerCase()
    );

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

  // Use unified customers API with CustomerType parameter
  const {
    customers,
    summary,
    isLoading,
    error,
    refetch: refetchCustomers,
  } = useCustomers(
    canViewCustomers
      ? {
          Page: page,
          PageSize: pageSize,
          StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          Search: search,
          status: status,
          CustomerType:
            customerType === CUSTOMER_TABS.corporate
              ? "Corporate"
              : "Individual",
        }
      : undefined
  );

  const {
    deactivateCustomer,
    isLoading: isLoadingDeactivate,
    isSuccess: isDeactivateSuccess,
  } = useDeactivateCustomer();

  const {
    activateCustomer,
    isLoading: isLoadingActivate,
    isSuccess: isActivateSuccess,
  } = useActivateCustomer();

  const [searchValue, setSearchValue] = useState(search);
  const [openCustomerModal, setOpenCustomerModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [dropdownItem, setDropdownItem] = useState({ status: "", id: "" });

  const handleDeactivate = () => {
    // Handle deactivation logic here
    deactivateCustomer(customerId);
  };

  const handleActivate = () => {
    // Handle activation logic here
    activateCustomer(customerId);
  };

  useEffect(() => {
    if (isDeactivateSuccess) {
      refetchCustomers();
      setIsDeactivateModalOpen(false);
    }
  }, [isDeactivateSuccess]);

  useEffect(() => {
    if (isActivateSuccess) {
      refetchCustomers();
      setIsActivateModalOpen(false);
    }
  }, [isActivateSuccess]);

  const handleExport = async (fileType: FileTypeProps) => {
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
                id: item.userId,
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

  const formattedOrganizationSummaryData = useMemo(() => {
    return [
      {
        label: "Total Customers",
        value: summary?.data?.totalCustomers,
        color: "text-purple-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#725AC1",
        icon: <UserIcon color="#725AC1" />,
      },
      {
        label: "Active Customers",
        value: summary?.data?.activeCustomers,
        color: "text-green-500",
        bg: "bg-[#EBF8EB]",
        iconColor: "#34B53A",
        icon: <UserIcon color="#34B53A" />,
      },
      {
        label: "Inactive Users",
        value: summary?.data?.inactiveCustomers,
        color: "text-gray-500",
        bg: "bg-[#EDEEF1]",
        iconColor: "#47536C",
        icon: <UserIcon color="#47536C" />,
      },
      {
        label: "New Users",
        value: summary?.data?.newCustomers,
        color: "text-yellow-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#4D1414",
        icon: <UserIcon color="#4D1414" />,
      },
    ];
  }, [summary, customerType, customers]);

  // drop down menu items - dynamic based on customer status
  // const moreDropdownMenu = [
  //   {
  //     id: 1,
  //     title:
  //       customerType === CUSTOMER_TABS.corporate
  //         ? "View Details"
  //         : "View customer",
  //     value: "view",
  //     onClick: (item: Dictionary) => {
  //       console.log(item);
  //       if (customerType === CUSTOMER_TABS.corporate) {
  //         // router.push(`/organizations/corporate-customers/${item.id}`);
  //       } else {
  //         setOpenCustomerModal(true);
  //         setCustomerId(item.id);
  //       }
  //     },
  //   },
  //   {
  //     id: 2,
  //     title: (item: Dictionary) => {
  //       // Check if customer is active or inactive based on status
  //       const isActive =
  //         item.status?.toLowerCase() === "active" ||
  //         item.status?.toLowerCase() === "approved" ||
  //         item.isActive === true;
  //       return isActive ? "Deactivate customer" : "Activate customer";
  //     },
  //     value: (item: Dictionary) => {
  //       const isActive =
  //         item.status?.toLowerCase() === "active" ||
  //         item.status?.toLowerCase() === "approved" ||
  //         item.isActive === true;
  //       return isActive ? "deactivate" : "activate";
  //     },
  //     onClick: (item: Dictionary) => {
  //       setIsModalOpen(true);
  //       setCustomerId(item.id);
  //       setDropdownItem({
  //         status:
  //           item.status?.toLowerCase() === "active" ||
  //           item.status?.toLowerCase() === "approved" ||
  //           item.isActive === true
  //             ? "deactivate"
  //             : "activate",
  //         id: item.id,
  //       });
  //     },
  //   },
  // ];

  const columns = useMemo(() => {
    if (customerType === CUSTOMER_TABS.individual || !customerType) {
      return getCustomersColumnsTwo({
        // moreDropdownMenu,
        setDropdownItem,
        setIsActivateModalOpen,
        setIsDeactivateModalOpen,
        setCustomerId,
        setOpenCustomerModal,
      });
    } else {
      return getCorporateCustomersColumns({
        // moreDropdownMenu,
        setDropdownItem,
        setIsActivateModalOpen,
        setIsDeactivateModalOpen,
        setCustomerId,
      });
    }
  }, [
    customerType,
    setDropdownItem,
    setIsActivateModalOpen,
    setIsDeactivateModalOpen,
    setCustomerId,
    setOpenCustomerModal,
  ]);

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
    pageCount: customers?.data?.totalPages || 0,
    itemsCount: customers?.data?.totalCount || 0,
    currentPage: customers?.data?.page || 1,
    isLoading: isLoading,
    searchValue: setSearchValue,
    setSelectedRows,
    tabTitle:
      customerType === CUSTOMER_TABS.individual || !customerType
        ? "Individual Customers"
        : "Corporate Customers",
  };

  return (
    <div>
      <h3 className="mt-10 md:mt-10 md:mb-2 text-base font-bold">Overview</h3>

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

      {canViewCustomersOverview && (
        <OverviewGrid stats={formattedOrganizationSummaryData ?? []} />
      )}

      <DeactivateModal
        open={isActivateModalOpen}
        onOpenChange={setIsActivateModalOpen}
        onConfirm={handleActivate}
        isLoading={isLoadingActivate}
        status={"Active"}
        title={`Are you sure you want to activate this customer?`}
        description={`By confirming this action, this customer will be subsequently activated
        .`}
        confirmText={"Activate"}
      />
      <DeactivateModal
        open={isDeactivateModalOpen}
        onOpenChange={setIsDeactivateModalOpen}
        onConfirm={handleDeactivate}
        isLoading={isLoadingDeactivate}
        status={"Inactive"}
        title={`Are you sure you want to deactivate this customer?`}
        description={`By confirming this action, this customer will be subsequently deactivated`}
        confirmText={"Deactivate"}
      />

      <CustomerDetailModal
        setOpen={setOpenCustomerModal}
        open={openCustomerModal}
        customerId={customerId}
      />

      {canViewCustomers && (
        <AllCustomersTable tableData={tableData} columns={columns} />
      )}
    </div>
  );
};

export default CustomerTab;
