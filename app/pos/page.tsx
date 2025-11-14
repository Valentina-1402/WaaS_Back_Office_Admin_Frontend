"use client";

import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import moment from "moment";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import DashboardBanner from "@/components/dashboard-banner";
import { AllPOSTable } from "@/components/tables/pos-table/all-pos-table";
import { getPOSColumns } from "@/components/tables/pos-table/pos-table-column";
import { formatNumber, parseApiError } from "@/utils/helpers";
import RouteGuard from "@/components/route-guard";
import { ProtectedRoute } from "@/components/protected-route";
import { usePermissions } from "@/hooks/use-permissions";
import { useGetLoggedInUser } from "@/hooks/use-auth";
import {
  usePOSDevices,
  useUnassignedPOSDevices,
  useAssignedPOSDevices,
  usePOSRequests,
  usePOSDeviceOverview,
} from "@/hooks/use-pos";
import { POSDevice } from "@/types";
import POSDeviceDetailModal from "@/components/modal/pos-device-detail-modal";
import { CustomTab } from "@/components/tab/custom-tab";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Plus, Package, PackageCheck, PackageX, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import OverviewGrid from "@/components/overview-grid";
import { PiPlusCircle } from "react-icons/pi";
import RegisterPOSModal from "@/components/modal/register-pos-modal";
import BatchRegisterModal from "@/components/modal/batch-register-modal";
import { POSRequestsTable } from "@/components/tables/pos-table/pos-requests-table";
import POSRequestDetailsModal from "@/components/modal/pos-request-details-modal";
import AssignPOSTerminalModal from "@/components/modal/assign-pos-terminal-modal";
import POSDetailsAssignmentModal from "@/components/modal/pos-details-assignment-modal";
import AssignedPOSRequestModal from "@/components/modal/assigned-pos-request-modal";

const { POS_ROUTE } = routesPath;

const TABS: Dictionary = {
  unassigned: "unassigned",
  assigned: "assigned",
  requests: "requests",
};

interface MapPOSDataProps {
  deviceID: string;
  merchantID: string;
  cashierID: string;
  assignedAt: undefined;
  createdAt: string;
  id: string;
  modelNo: string;
  serialNo: string;
  organization?: {
    name: string;
    id: string;
  };
  organizationId?: string;
  assignmentDate?: string;
  registrationDate: string;
  status: "Assigned" | "Unassigned";
}

const POS = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const queryClient = useQueryClient();

  const [selectedRows, setSelectedRows] = useState([]);
  const [tab, setTab] = useQueryState("tab", { defaultValue: TABS.unassigned });
  const [openBatchAction, setOpenBatchAction] = useState<boolean>(false);
  const [openAction, setOpenAction] = useState<boolean>(false);

  // POS Request Modal States
  const [openRequestDetails, setOpenRequestDetails] = useState<boolean>(false);
  const [openAssignPOS, setOpenAssignPOS] = useState<boolean>(false);
  const [openPOSDetails, setOpenPOSDetails] = useState<boolean>(false);
  const [openAssignedPOSRequest, setOpenAssignedPOSRequest] =
    useState<boolean>(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [selectedTerminal, setSelectedTerminal] = useState<any>(null);
  const [isAssigning, setIsAssigning] = useState(false);

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;

  // Get sorting parameters from URL
  const sortParam = searchParams.get("sort");
  const [sortColumn, sortOrder] = sortParam?.split(".") || [];

  // Use different hooks based on the selected tab - only fetch data for active tab
  const {
    devices: unassignedDevices,
    isLoading: isLoadingUnassigned,
    pageCount: unassignedPageCount,
    itemsCount: unassignedItemsCount,
    currentPage: unassignedCurrentPage,
    error: unassignedError,
  } = useUnassignedPOSDevices(
    {
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
      EndDate:
        endDate || startDate
          ? moment(endDate || startDate).format("YYYY-MM-DD")
          : undefined,
      Search: search,
      SortBy: sortColumn || undefined,
      SortOrder: sortOrder || undefined,
    },
    {
      enabled: (tab || TABS.unassigned) === TABS.unassigned,
    }
  );

  const {
    devices: assignedDevices,
    isLoading: isLoadingAssigned,
    pageCount: assignedPageCount,
    itemsCount: assignedItemsCount,
    currentPage: assignedCurrentPage,
    error: assignedError,
  } = useAssignedPOSDevices(
    {
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
      EndDate:
        endDate || startDate
          ? moment(endDate || startDate).format("YYYY-MM-DD")
          : undefined,
      Search: search,
      SortBy: sortColumn || undefined,
      SortOrder: sortOrder || undefined,
    },
    {
      enabled: (tab || TABS.unassigned) === TABS.assigned,
    }
  );

  const {
    requests: posRequests,
    isLoading: isLoadingRequests,
    error: requestsError,
  } = usePOSRequests(
    {
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
      EndDate:
        endDate || startDate
          ? moment(endDate || startDate).format("YYYY-MM-DD")
          : undefined,
      Search: search,
      SortBy: sortColumn || undefined,
      SortOrder: sortOrder || undefined,
    },
    {
      enabled: (tab || TABS.unassigned) === TABS.requests,
    }
  );

  // Get device overview data from the new endpoint
  const { deviceOverview, isLoading: isLoadingOverview } =
    usePOSDeviceOverview();

  // Determine which data to use based on current tab
  const getCurrentData = () => {
    const currentTab = tab || TABS.unassigned;
    switch (currentTab) {
      case TABS.unassigned:
        return {
          devices: unassignedDevices,
          isLoading: isLoadingUnassigned,
          error: unassignedError,
          pageCount: unassignedPageCount,
          itemsCount: unassignedItemsCount,
          currentPage: unassignedCurrentPage,
        };
      case TABS.assigned:
        return {
          devices: assignedDevices,
          isLoading: isLoadingAssigned,
          error: assignedError,
          pageCount: assignedPageCount,
          itemsCount: assignedItemsCount,
          currentPage: assignedCurrentPage,
        };
      case TABS.requests:
        return {
          devices: [],
          isLoading: isLoadingRequests,
          error: requestsError,
          pageCount: 0,
          itemsCount: 0,
          currentPage: 1,
        };
      default:
        return {
          devices: unassignedDevices,
          isLoading: isLoadingUnassigned,
          error: unassignedError,
          pageCount: unassignedPageCount,
          itemsCount: unassignedItemsCount,
          currentPage: unassignedCurrentPage,
        };
    }
  };

  // Get current loading state for the active tab
  const getCurrentLoadingState = () => {
    const currentTab = tab || TABS.unassigned;
    switch (currentTab) {
      case TABS.unassigned:
        return isLoadingUnassigned;
      case TABS.assigned:
        return isLoadingAssigned;
      case TABS.requests:
        return isLoadingRequests;
      default:
        return isLoadingUnassigned;
    }
  };

  const {
    devices,
    isLoading,
    error,
    pageCount,
    itemsCount,
    currentPage: currentPageData,
  } = getCurrentData();

  const [searchValue, setSearchValue] = useState(search || "");
  const [openDeviceModal, setOpenDeviceModal] = useState(false);
  const [selectedDeviceId, setSelectedDeviceId] = useState<
    string | undefined
  >();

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
  }, [searchValue, setSearch]);

  // Sync searchValue with search query param when it changes
  useEffect(() => {
    setSearchValue(search || "");
  }, [search]);

  const onTabChange = (value: string) => {
    setTab(value);
    setPage("1");
  };

  const onViewDevice = (device: POSDevice) => {
    setSelectedDeviceId(device.id);
    setOpenDeviceModal(true);
  };

  // POS Request Modal Handlers
  const handleViewRequest = (request: any) => {
    setSelectedRequest(request);

    // Show different modals based on request status
    if (request.statusName === "Pending") {
      setOpenRequestDetails(true);
    } else if (
      request.statusName === "Assigned" ||
      request.statusName === "Pending" ||
      request.statusName === "Delivered" ||
      request.statusName === "Approved"
    ) {
      setOpenAssignedPOSRequest(true);
    }
  };

  const handleAssignPOS = (request: any) => {
    // Only allow assignment for pending requests
    if (request.status !== "Pending") {
      toast.error("Only pending requests can be assigned a POS terminal");
      return;
    }
    setOpenRequestDetails(false);
    setOpenAssignPOS(true);
  };

  const handleSelectTerminal = (terminal: any) => {
    setSelectedTerminal(terminal);
    setOpenAssignPOS(false);
    setOpenPOSDetails(true);
  };

  const handleSelectDifferent = () => {
    setOpenPOSDetails(false);
    setOpenAssignPOS(true);
  };

  const handleAssignTerminal = async (terminal: any, deliveryDate: string) => {
    setIsAssigning(true);
    try {
      // Prepare the data for the assign device API according to the schema
      const assignData = {
        organizationId: selectedRequest?.organisation?.id,
        accountNumber: selectedRequest?.walletAccountNumber || "",
        deviceID: terminal.deviceId,
        fullName: selectedRequest?.contactName || "",
        email: selectedRequest?.contactEmail || "",
        phone: selectedRequest?.contactNumber || "",
        address: selectedRequest?.streetAddress || "",
      };

      // Call the assign device API
      await apiClient.pos.assignDeviceToRequest(assignData);

      toast.success("POS Terminal assigned successfully!");
      setOpenPOSDetails(false);
      setSelectedRequest(null);
      setSelectedTerminal(null);

      // Refresh the data to show updated status
      refreshCurrentTabData();
    } catch (error) {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    } finally {
      setIsAssigning(false);
    }
  };

  const handleBackToAssign = () => {
    setOpenPOSDetails(false);
    setOpenAssignPOS(true);
  };

  const handleBackToRequest = () => {
    setOpenAssignPOS(false);
    setOpenRequestDetails(true);
  };

  const handleUpdateRequestStatus = (requestId: string, status: string) => {
    // The API call is now handled in the modal, this is just for local state updates

    // Update the local data to reflect the new status
    const updatedRequests = mapPOSRequestsData.map((req: any) =>
      req.id === requestId
        ? { ...req, status: status as "Pending" | "Assigned" | "Delivered" }
        : req
    );

    // In a real app, you'd update the state here
    // For now, the API call in the modal will refresh the data
    toast.success("Request status updated successfully!");

    setOpenAssignedPOSRequest(false);
    setSelectedRequest(null);
  };

  const handleCancelAssignedRequest = () => {
    setOpenAssignedPOSRequest(false);
    setSelectedRequest(null);
  };

  const refreshCurrentTabData = () => {
    const currentTab = tab || TABS.unassigned;
    if (currentTab === TABS.unassigned) {
      queryClient.invalidateQueries({ queryKey: ["unassigned-pos-devices"] });
    } else if (currentTab === TABS.assigned) {
      queryClient.invalidateQueries({ queryKey: ["assigned-pos-devices"] });
    } else if (currentTab === TABS.requests) {
      queryClient.invalidateQueries({ queryKey: ["pos-requests"] });
    }
    // Also refresh the device overview data
    queryClient.invalidateQueries({ queryKey: ["pos-device-overview"] });
  };

  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (fileType: FileTypeProps) => {
    setIsExporting(true);
    try {
      const params: any = {
        Page: page,
        PageSize: pageSize,
        // StartDate: startDate
        //   ? moment(startDate).format("YYYY-MM-DD")
        //   : undefined,
        // EndDate:
        //   endDate || startDate
        //     ? moment(endDate || startDate).format("YYYY-MM-DD")
        //     : undefined,

        Search: search,
        SortBy: sortColumn || undefined,
        SortOrder: sortOrder || undefined,
        FileType: fileType,
        fileType: fileType,
      };

      if (startDate) {
        params.StartDate = moment(startDate).format("YYYY-MM-DD");
      }
      if (endDate || startDate) {
        params.EndDate = moment(endDate || startDate).format("YYYY-MM-DD");
      }
      // Use appropriate export function based on current tab
      const currentTab = tab || TABS.unassigned;
      switch (currentTab) {
        case TABS.unassigned:
          await apiClient.pos.exportUnassignedDevices(params);
          break;
        case TABS.assigned:
          await apiClient.pos.exportAssignedDevices(params);
          break;
        case TABS.requests:
          await apiClient.pos.exportPOSRequests(params);
          break;
        default:
          await apiClient.pos.exportDevices(params);
      }

      toast.success("Export completed successfully.");
    } catch (error) {
      toast.error("Failed to export data.");
    } finally {
      setIsExporting(false);
    }
  };

  // Map POS requests data from API response
  const mapPOSRequestsData = useMemo(() => {
    if (!posRequests) return [];

    return posRequests?.map((item: any, index: number) => {
      // Map status from number to string
      const getStatus = (status: number) => {
        switch (status) {
          case 0:
            return "Pending";
          case 1:
            return "Approved";
          case 2:
            return "Assigned";
          case 3:
            return "Delivered";
          case 4:
            return "Failed";
          default:
            return "Pending";
        }
      };

      // Format date
      const formatDate = (dateString: string) => {
        if (!dateString) return "N/A";
        try {
          const date = new Date(dateString);
          return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
        } catch {
          return "N/A";
        }
      };

      return {
        id: item.organizationId || `req-${index + 1}`,
        no: index + 1,
        organisation: {
          name: item.organizationName || "N/A",
          id: item.organizationId || "N/A",
        },
        contactName: item.contactFullName || "N/A",
        contactEmail: item.contactEmailAddress || "N/A",
        contactNumber: item.phoneNumber || "N/A",
        dateRequested: formatDate(item.dateCreated),
        status: getStatus(item.status) as "Pending" | "Assigned" | "Delivered",
        // Additional fields from API response
        walletAccountNumber:
          item.walletAccountNumber || item.accountNumber || "",
        walletName: item.walletName,
        streetAddress: item.streetAddress,
        city: item.city,
        state: item.state,
        merchantId: item.merchantId,
        // Status mapping
        statusCode: item.status,
        statusName: item.statusName,
      };
    });
  }, [posRequests]);

  const mapPOSData = useMemo(
    () =>
      devices?.map((item: MapPOSDataProps) => {
        return {
          id: item?.id ?? "-",
          modelNo: item?.modelNo ?? "N/A",
          serialNumber: item?.serialNo ?? "N/A",
          organizationId: item?.organizationId ?? "N/A",
          organization: {
            name: item?.organization ?? "N/A",
            id: item?.organizationId ?? "N/A",
          },
          cashierId: item?.cashierID ?? "N/A",
          assignmentDate: item?.assignedAt || undefined,
          registrationDate: item?.createdAt ?? "N/A",
          status: item?.status ?? "Unassigned",
          merchantId: item?.merchantID ?? "N/A",
          deviceId: item?.deviceID ?? "N/A",
        };
      }) || [],
    [devices]
  );

  // Create separate table data for different tabs
  const posDevicesTableData = {
    data: mapPOSData || [],
    setPage,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount,
    itemsCount,
    currentPage: currentPageData,
    isLoading: isLoading,
    pageSize: pageSize,
    setSelectedRows,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab: tab || TABS.unassigned,
    setTab,
    sortColumn,
    sortOrder,
    searchValue,
    onSearch,
  };

  const posRequestsTableData = {
    data: mapPOSRequestsData || [],
    setPage,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    pageCount: 0,
    itemsCount: 0,
    currentPage: 1,
    isLoading: isLoadingRequests,
    pageSize: pageSize,
    setSelectedRows,
    onExport: handleExport,
    TABS,
    onTabChange,
    tab: tab || TABS.unassigned,
    setTab,
    sortColumn,
    sortOrder,
    searchValue,
    onSearch,
  };

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Ensure tab is initialized with a default value if not set
  useEffect(() => {
    if (!tab) {
      setTab(TABS.unassigned);
    }
  }, [tab, setTab]);

  const columns = useMemo(
    () =>
      getPOSColumns({
        onViewDevice,
      }),
    [onViewDevice]
  );

  // Get counts from the new device overview endpoint
  const counts = {
    total: deviceOverview.totalDevices,
    assigned: deviceOverview.assignedDevices,
    unassigned: deviceOverview.unassignedDevices,
    requests: deviceOverview.pendingRequests,
  };

  // Overview cards data
  const overviewData = [
    {
      label: "TOTAL POS TERMINALS",
      value: typeof counts.total === "number" ? counts.total : 0,
      color: "text-purple-500",
      bg: "bg-purple-100",
      iconColor: "#725AC1",
      icon: <Package className="h-6 w-6 text-purple-600" />,
    },
    {
      label: "ASSIGNED TERMINALS",
      value: typeof counts.assigned === "number" ? counts.assigned : 0,
      color: "text-green-500",
      bg: "bg-green-100",
      iconColor: "#34B53A",
      icon: <PackageCheck className="h-6 w-6 text-green-600" />,
    },
    {
      label: "UNASSIGNED TERMINALS",
      value: typeof counts.unassigned === "number" ? counts.unassigned : 0,
      color: "text-purple-500",
      bg: "bg-purple-50",
      iconColor: "#725AC1",
      icon: <PackageX className="h-6 w-6 text-primary" />,
    },
    {
      label: "PENDING REQUESTS",
      value: typeof counts.requests === "number" ? counts.requests : 0,
      color: "text-orange-500",
      bg: "bg-orange-100",
      iconColor: "#FF9500",
      icon: <Clock className="h-6 w-6 text-orange-600" />,
    },
  ];

  return (
    <RouteGuard>
      <div className="min-h-screen">
        <div className="p-6">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                POS Module
              </h1>
              <p className="text-gray-600">
                An overview of all registered POS devices
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 hover:text-primary px-6 py-2 rounded-[15px]"
                onClick={() => setOpenBatchAction(true)}
              >
                Batch Register
              </Button>
              <Button
                className="bg-primary hover:bg-primary text-white px-6 py-2 rounded-[15px]"
                onClick={() => setOpenAction(true)}
              >
                Register POS
                <PiPlusCircle className="h-4 w-4 mr-2" />
              </Button>
            </div>
          </div>

          {/* Overview Cards */}
          <OverviewGrid stats={overviewData} loading={isLoadingOverview} />

          {/* Table Section */}
          <ProtectedRoute requiredModule="pos">
            {isExporting && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 flex flex-col items-center space-y-4">
                  <LoadingSpinner size="lg" text="Exporting data..." />
                </div>
              </div>
            )}
            {(tab || TABS.unassigned) === TABS.requests ? (
              <POSRequestsTable
                tableData={posRequestsTableData}
                onViewRequest={handleViewRequest}
              />
            ) : (
              <AllPOSTable
                tableData={posDevicesTableData}
                columns={columns}
                onViewDevice={onViewDevice}
              />
            )}
          </ProtectedRoute>
        </div>

        <POSDeviceDetailModal
          open={openDeviceModal}
          onOpenChange={setOpenDeviceModal}
          deviceId={selectedDeviceId}
        />

        {/* Register POS Modal */}
        <RegisterPOSModal
          open={openAction}
          onOpenChange={setOpenAction}
          onSuccess={refreshCurrentTabData}
        />

        {/* Batch Register Modal */}
        <BatchRegisterModal
          open={openBatchAction}
          onOpenChange={setOpenBatchAction}
          onSuccess={refreshCurrentTabData}
        />

        {/* POS Request Details Modal */}
        <POSRequestDetailsModal
          open={openRequestDetails}
          onOpenChange={setOpenRequestDetails}
          request={selectedRequest}
          onAssignPOS={handleAssignPOS}
        />

        {/* Assign POS Terminal Modal */}
        <AssignPOSTerminalModal
          open={openAssignPOS}
          onOpenChange={setOpenAssignPOS}
          request={selectedRequest}
          onSelectTerminal={handleSelectTerminal}
          onBack={handleBackToRequest}
        />

        {/* POS Details Assignment Modal */}
        <POSDetailsAssignmentModal
          open={openPOSDetails}
          onOpenChange={setOpenPOSDetails}
          request={selectedRequest}
          selectedTerminal={selectedTerminal}
          onAssignTerminal={handleAssignTerminal}
          onSelectDifferent={handleSelectDifferent}
          onBack={handleBackToAssign}
          isAssigning={isAssigning}
        />

        {/* Assigned POS Request Modal */}
        <AssignedPOSRequestModal
          open={openAssignedPOSRequest}
          onOpenChange={setOpenAssignedPOSRequest}
          request={selectedRequest}
          onUpdateStatus={handleUpdateRequestStatus}
          onCancel={handleCancelAssignedRequest}
        />
      </div>
    </RouteGuard>
  );
};

export default POS;
