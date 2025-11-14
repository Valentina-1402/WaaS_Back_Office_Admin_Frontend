import { CustomTab } from "@/components/tab/custom-tab";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dictionary } from "@/types/dictionary";
import { X } from "lucide-react";
import React, { SetStateAction, useMemo, useState } from "react";
import { PiCalendarBlankDuotone } from "react-icons/pi";
import RolesList from "../_components/roles-list";
import Access from "../_components/access";
import MembersList from "../_components/members-list";
import { useRoleById, useRoles } from "@/hooks/use-roles";
import { useQueryState } from "nuqs";
import { useSearchParams } from "next/navigation";
import { useRoleUsers } from "@/hooks/use-user";
import RoleDetails from "../_components/role-details";
import { format } from "date-fns";
import { getRolesTableColumns } from "@/components/tables/teams-table/roles-table-column";
import { DataTable } from "@/components/tables/data-table";
import { useDataTable } from "@/hooks/use-data-table";
import AddRoleModal from "@/components/modal/add-role-modal";
import { AllRolesTable } from "@/components/tables/teams-table/all-roles-table";
import moment from "moment";

interface RoleProps {
  id: string;
  name: string;
  date?: string;
  permissions?: string[];
  description?: string;
  color?: string;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Admin" | "Member";
  status: "online" | "offline";
  avatar?: string;
  lastActive?: string;
}

const RolesPermissions = () => {
  const searchParams = useSearchParams();

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [openAddRoleModal, setOpenAddRoleModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState({});

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  const { roles, isLoading, error, refetch } = useRoles({
    Page: page,
    PageSize: pageSize,
    Search: search,
    status: status,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
  });

  const mapTeamMembersData = useMemo(
    () =>
      roles?.data?.data
        ? roles?.data?.data?.map((item: RoleProps) => {
            // Check if role is SuperAdmin or contains "super admin" in the name
            const isSuperAdmin =
              item?.name?.toLowerCase().includes("super admin") ||
              item?.name?.toLowerCase().includes("superadmin") ||
              item?.name?.toLowerCase().includes("admin");

            return {
              id: item.id,
              role: item?.name,
              assignedTo: [],
              date: item?.date,
              canEdit: !isSuperAdmin, // Disable edit for SuperAdmin roles
              permissions: item?.permissions,
            };
          })
        : [],
    [roles?.data?.data]
  );

  const columns = getRolesTableColumns(setOpenAddRoleModal, setSelectedRole);

  const tableData = {
    data: mapTeamMembersData || [],
    isLoading: isLoading,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: roles?.data?.totalPages,
    itemsCount: roles?.data?.totalCount,
    currentPage: roles?.data?.page,
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <AddRoleModal
        open={openAddRoleModal}
        onOpenChange={setOpenAddRoleModal}
        onConfirm={() => null}
        title={"Edit Role"}
        confirmText="Edit Role"
        isEdit={true}
        selectedRole={selectedRole}
      />
      <AllRolesTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default RolesPermissions;
