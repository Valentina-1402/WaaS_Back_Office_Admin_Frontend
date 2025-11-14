import DeactivateModal from "@/components/modal/deactivate-modal";
import CustomModal from "@/components/modal/deactivate-modal";
import OverviewGrid from "@/components/overview-grid";
import { CustomTab } from "@/components/tab/custom-tab";
import { AllOrganizationTable } from "@/components/tables/organization-table/all-organization-table";
import { getOrganizationColumns } from "@/components/tables/organization-table/organization-table-column";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useGetLoggedInUser } from "@/hooks/use-auth";
import {
  useOrganizations,
  useToggleOrganizationStatus,
} from "@/hooks/use-organization";
import { usePermissions } from "@/hooks/use-permissions";
import { apiClient } from "@/lib/api-client";
import { Dictionary, FileTypeProps } from "@/types/dictionary";
import routesPath from "@/utils/routes";
import { ColumnDef } from "@tanstack/react-table";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
const { ORGANIZATIONS_ROUTE } = routesPath;

interface TableDataProps {
  data: any[];
  pageCount: number;
  itemsCount: number;
  currentPage: number;
  table: any;
}
interface SummaryDataProps {
  activeOrganizations: number;
  inactiveOrganizations: number;
  newOrganizations: number;
  totalOrganizations: number;
}

interface OrganizationTabProps {
  setIsModalOpen: (item: boolean) => void;
  isModalOpen: boolean;
}

interface MapOrganizationDataProps {
  id: string | number;
  name: string;
  noOfCustomers: string | number;
  noOfWallets: string | number;
  noOfCards: string | number;
  dateJoined: string;
  status: string;
}

const OrganizationTab = ({
  setIsModalOpen,
  isModalOpen,
}: OrganizationTabProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { hasModulePermission } = usePermissions();
  const { user } = useGetLoggedInUser();

  const permissionsArray = user?.data?.permissions.split(",");

  // Normalize array entries to lowercase for case-insensitive comparison
  const normalizedPermissionsArray = permissionsArray.map((item: string) =>
    item.toLowerCase()
  );

  // Check for wildcard permission first
  const hasWildcardPermission = normalizedPermissionsArray.includes("*");

  // Check if the permission is in the array (or if wildcard is present)
  const viewOrganizationPermission = "Organizations.GetOrganizations.read";
  const canViewOrganizations =
    hasWildcardPermission ||
    normalizedPermissionsArray.includes(
      viewOrganizationPermission.toLowerCase()
    );

  // Check if user has permission to view organizations summary
  const viewOrganizationsSummaryPermission =
    "organizations.organizationssummary.read";
  const canViewOrganizationsSummary =
    hasWildcardPermission ||
    normalizedPermissionsArray.includes(
      viewOrganizationsSummaryPermission.toLowerCase()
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

  const [fileType, setFileType] = useState("");
  const [table, setTable] = useState<any>();
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(search);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedOrganization, setSelectedOrganization] = useState("");
  const [dropdownItem, setDropdownItem] = useState({ status: "", id: "" });

  // Sub-tabs for All / Active / Inactive organizations
  const [orgList, setOrgList] = useQueryState("orgList", {
    defaultValue: "active",
  });

  // Only call the organizations endpoint if user has permission
  const { organizations, summary, isLoading, error } = useOrganizations(
    canViewOrganizations
      ? {
          Page: page,
          PageSize: pageSize,
          StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
          EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
          Search: search,
          fileType: fileType,
          status: status,
          listType: orgList as "all" | "active" | "inactive",
        }
      : undefined
  );

  const { toggleStatus, isToggling, isSuccess } = useToggleOrganizationStatus(
    dropdownItem.id,
    {
      activate: dropdownItem.status === "Active" ? "false" : "true",
    }
  );

  const handleDeactivate = async () => {
    // Handle deactivation logic here
    toggleStatus();
  };

  const handleExport = async (fileType: FileTypeProps) => {
    try {
      await apiClient.organizations.exportFile({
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

  useEffect(() => {
    if (isSuccess) {
      setIsModalOpen(false);
    }
  }, [isSuccess]);

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, setSearch]);

  const onSearch = (e: { target: { value: SetStateAction<string> } }) => {
    setPage("1");
    setSearchValue(e.target.value);
  };

  const formattedOrganizationSummaryData = useMemo(
    () => [
      {
        label: "Total Organizations",
        value: summary?.data?.totalOrganizations,
        color: "text-purple-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#725AC1",
      },
      {
        label: "Active Organizations",
        value: summary?.data?.activeOrganizations,
        color: "text-green-500",
        bg: "bg-[#EBF8EB]",
        iconColor: "#34B53A",
      },
      {
        label: "Inactive Organizations",
        value: summary?.data?.inactiveOrganizations,
        color: "text-gray-500",
        bg: "bg-[#EDEEF1]",
        iconColor: "#47536C",
      },
      {
        label: "New Organizations",
        value: summary?.data?.newOrganizations,
        color: "text-yellow-500",
        bg: "bg-[#FFF7E5]",
        iconColor: "#FF9900",
      },
    ],
    [summary]
  );

  const mapOrganizationData = useMemo(
    () =>
      organizations?.data?.data
        ? organizations?.data?.data?.map((item: MapOrganizationDataProps) => {
            return {
              organizationId: item.id,
              organisation: item.name,
              noOfUsers: item.noOfCustomers,
              noOfWallets: item.noOfWallets,
              noOfCards: item.noOfCards,
              dateJoined:
                moment(item.dateJoined).format("DD MMM. YYYY hh:mma") ?? "-",
              status: item.status,
            };
          })
        : [],
    [organizations?.data?.data]
  );

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // drop down menu items
  // const moreDropdownMenu = [
  //   {
  //     id: 1,
  //     title: "View organization",
  //     value: "view",
  //     onClick: (item: Dictionary) => {
  //       router.push(`${ORGANIZATIONS_ROUTE}/${item.id}`);
  //     },
  //   },
  //   {
  //     id: 2,
  //     title: "Activate/Deactivate organization",
  //     value: "deactivate",
  //     onClick: (item: Dictionary) => {
  //       setIsModalOpen(true);
  //       setSelectedOrganization(item.id);
  //     },
  //   },
  // ];

  const moreDropdownMenu = [
    {
      id: 1,
      title: "View organization",
      value: "view",
      href: (item: Dictionary) => `${ORGANIZATIONS_ROUTE}/${item}`, // <-- href for Link
    },
    {
      id: 2,
      title: "Activate/Deactivate organization",
      value: "deactivate",
      onClick: (item: Dictionary) => {
        setIsModalOpen(true);
        setSelectedOrganization(item.id);
      },
    },
  ];

  const columns = useMemo(
    () =>
      getOrganizationColumns({
        moreDropdownMenu,
        setDropdownItem,
      }),
    []
  );

  const tableData = {
    data: mapOrganizationData || [],
    onSearch: onSearch,
    // setTable: setTable,
    handleExport: handleExport,
    setFilterOpen: setFilterOpen,
    // query: query,
    // mapUserData: mapUserData,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: organizations?.data?.totalPages,
    itemsCount: organizations?.data?.totalCount,
    currentPage: organizations?.data?.page,
    isLoading: isLoading,
    searchValue: setSearchValue,
    // moreDropdownMenu: moreDropdownMenu,
    setSelectedRows: setSelectedRows,
    table: table,
    // handleCheckboxChangeFilter: handleCheckboxChangeFilter,
    // setOpenDeleteBulk: setOpenDeleteBulk,
    // openBulkUploadModal: () => setOpenBulk(true),
    orgList,
    setOrgList,
  };

  return (
    <div>
      <h3 className="mt-10 md:mt-10 md:mb-2 text-base font-bold">Overview</h3>
      {canViewOrganizationsSummary && (
        <OverviewGrid stats={formattedOrganizationSummaryData} />
      )}

      <DeactivateModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirm={handleDeactivate}
        isLoading={isToggling}
        status={dropdownItem.status}
      />

      {canViewOrganizations && (
        <div className="pt-6">
          <AllOrganizationTable tableData={tableData} columns={columns} />
        </div>
      )}
    </div>
  );
};

export default OrganizationTab;
