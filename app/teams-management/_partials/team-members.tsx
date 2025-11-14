import { Dictionary } from "@/types/dictionary";
import React, { useEffect, useMemo, useState } from "react";
import { useDeactivateMember, useUsers } from "@/hooks/use-user";
import { useQueryState } from "nuqs";
import { useSearchParams } from "next/navigation";
import DeactivateModal from "@/components/modal/deactivate-modal";
import { PiUsersThree } from "react-icons/pi";
import { extractMainModules } from "@/utils/helpers";
import { AllTeamMemberTable } from "@/components/tables/teams-table/all-team-members-table";
import { getTeamMemberColumns } from "@/components/tables/teams-table/team-member-table-column";
import { usePermissions } from "@/hooks/use-permissions";

const ACTIVITIES_TABS: Dictionary = {
  activities: "activities",
  access: "access",
};

interface TeamMemberProps {
  id: string;
  avatar?: string;
  lastActive?: string;
  firstName: string;
  lastName: string;
  email: string;
  userName: string;
  role: string;
  permissions: string[];
  isActive: boolean;
}

const TeamMembers = () => {
  const searchParams = useSearchParams();
  const { user } = usePermissions();

  const [activitiesTab, setActivitiesTab] = useState<string>(
    ACTIVITIES_TABS.activities
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState<TeamMemberProps | null>();

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  const { users, isLoading, error, refetch } = useUsers({
    Page: page,
    PageSize: pageSize,
    Search: search,
    status: status,
  });

  const mapTeamMembersData = useMemo(
    () =>
      users?.data?.data
        ? users?.data?.data?.map((item: TeamMemberProps) => {
            return {
              id: item.id,
              firstName: item.firstName,
              lastName: item.lastName,
              name: `${item.firstName} ${item.lastName}`,
              email: item.email,
              userName: item.userName,
              role: item.role,
              permissions:
                extractMainModules(item?.permissions)?.[0] === "*"
                  ? "All Modules"
                  : extractMainModules(item?.permissions)?.join(", "),
              isActive: item.isActive,
            };
          })
        : [],
    [users?.data?.data]
  );

  const [selectedMember, setSelectedMember] = useState<TeamMemberProps | null>(
    mapTeamMembersData[0]
  );

  // const {
  //   user,
  //   isLoading: isLoadingUser,
  //   error: errorUser,
  // } = useUserById(selectedMember?.id);

  const {
    deactivateMember,
    isLoading: isLoadingDeactivate,
    isSuccess: isSuccessMember,
  } = useDeactivateMember(selected?.isActive ? false : true);

  // const mapTeamMembersData = useMemo(
  //   () =>
  //     users?.data?.data
  //       ? users?.data?.data?.map((item: any) => {
  //           return {
  //             organizationId: item.id,
  //             organisation: item.name,
  //             noOfUsers: item.noOfCustomers,
  //             noOfWallets: item.noOfWallets,
  //             noOfCards: item.noOfCards,
  //             dateJoined:
  //               moment(item.dateJoined).format("DD MMM. YYYY hh:mma") ?? "-",
  //             status: item.status,
  //           };
  //         })
  //       : [],
  //   [users?.data?.data]
  // );

  // Helper function to check if a role is SuperAdmin or Admin
  const isAdminRole = (role: string): boolean => {
    if (!role) return false;
    const roleLower = role.toLowerCase();
    return (
      roleLower === "superadmin" ||
      roleLower === "admin" ||
      roleLower.includes("super admin") ||
      roleLower.includes("admin")
    );
  };

  // Helper function to check if current user can deactivate target user
  const canDeactivateUser = (currentUserRole: string, targetUserRole: string): boolean => {
    // If target user is not an admin role, anyone can deactivate them
    if (!isAdminRole(targetUserRole)) {
      return true;
    }
    
    // If target user is an admin role, only super admin can deactivate them
    const currentRoleLower = currentUserRole?.toLowerCase();
    const targetRoleLower = targetUserRole?.toLowerCase();
    
    // Super admin cannot deactivate other super admins
    if (targetRoleLower === "superadmin" || targetRoleLower?.includes("super admin")) {
      return false;
    }
    
    // Only super admin can deactivate admin users
    return currentRoleLower === "superadmin" || currentRoleLower?.includes("super admin");
  };

  const handleDeactivate = () => {
    if (!selected) return;

    // Check if current user can deactivate the selected user
    const canDeactivate = canDeactivateUser(user?.data?.role || "member", selected.role);
    
    if (!canDeactivate) {
      console.warn("You don't have permission to deactivate this user");
      return;
    }

    // Handle deactivation logic here
    deactivateMember(selected?.id);
  };

  const columns = useMemo(
    () =>
      getTeamMemberColumns({
        setIsModalOpen,
        setSelected,
        currentUserRole: user?.data?.role || "member",
      }),
    [user?.data?.role]
  );

  useEffect(() => {
    if (isSuccessMember) {
      setIsModalOpen(false);
      setSelectedMember(null);
    }
  }, [isSuccessMember]);

  const tableData = {
    data: mapTeamMembersData || [],
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: users?.data?.totalPages,
    itemsCount: users?.data?.totalCount,
    currentPage: users?.data?.page,
    isLoading: isLoading,
    // setSelectedRows: setSelectedRows,
    // table: table,
  };

  return (
    <div className="mt-14">
      <DeactivateModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirm={handleDeactivate}
        title={`Are you sure you want to ${
          selected?.isActive ? "deactivate" : "activate"
        } this member?"`}
        description={`By confirming this action, this member will be subsequently ${
          selected?.isActive ? "deactivated" : "activated"
        }.`}
        confirmText={`${selected?.isActive ? "Deactivate" : "Activate"}`}
        isLoading={isLoadingDeactivate}
        cancelText="Cancel"
        icon={<PiUsersThree className="h-6 w-6 text-red-500" />}
        confirmButtonClassName="bg-red-600 hover:bg-red-700"
      />

      <div className="grid gap-6">
        <AllTeamMemberTable tableData={tableData} columns={columns} />
      </div>
    </div>
  );
};

export default TeamMembers;
