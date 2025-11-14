import { CustomTab } from "@/components/tab/custom-tab";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import React, { SetStateAction, useMemo, useState } from "react";
import Access from "./access";
import MembersList from "./members-list";
import { Dictionary } from "@/types/dictionary";
import { X } from "lucide-react";
import { useRoleUsers } from "@/hooks/use-user";
import { groupPermissions } from "@/utils/helpers";

const ACTIVITIES_TABS: Dictionary = {
  access: "access",
  users: "users",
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

interface RoleDetailsProps {
  selectedRole: any;
  setShowSidebar: SetStateAction<any>;
}

const RoleDetails = ({ selectedRole, setShowSidebar }: RoleDetailsProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const permissions = groupPermissions(selectedRole?.permissions);
  const {
    users,
    isLoading: isLoadingUsers,
    error: usersError,
  } = useRoleUsers(selectedRole?.id);

  const [activitiesTab, setActivitiesTab] = useState<string>(
    ACTIVITIES_TABS.access
  );

  // Check if role is SuperAdmin or contains "super admin" in the name
  const isSuperAdmin =
    selectedRole?.name?.toLowerCase().includes("super admin") ||
    selectedRole?.name?.toLowerCase().includes("superadmin");

  const onActivitiesTabChange = (value: SetStateAction<string>) => {
    setActivitiesTab(value);
  };

  const mapUsersData = useMemo(
    () =>
      users?.data
        ? users?.data?.map((item: TeamMemberProps) => {
            return {
              id: item.id,
              email: item.email,
              firstName: item.firstName,
              name: `${item.firstName} ${item.lastName}`,
              lastName: item.lastName,
              permissions: item.permissions,
              isActive: item.isActive,
              role: item.role,
              userName: item.userName,
            };
          })
        : [],
    [users?.data]
  );

  const filteredMembers = mapUsersData.filter(
    (user: { name: string; email: string }) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-slate-300">
                {selectedRole.name
                  .split(" ")
                  .map((n: any[]) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div>
              <h3 className="text-primary-text text-sm font-semibold">
                {selectedRole.name}
              </h3>
              <p className="text-xs text-gray-500">
                Date Created: {selectedRole.date}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={isSuperAdmin}
              className={`py-4 px-6 rounded-[15px] h-full flex items-center gap-x-1 border-[#FF3A29] hover:bg-transparent ${
                isSuperAdmin ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Delete
            </Button>

            <Button
              disabled={isSuperAdmin}
              className={`py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1 ${
                isSuperAdmin ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Edit
            </Button>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4"
          onClick={() => setShowSidebar(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div>
        {/* Activities & Access */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            {/* <h4 className="font-medium">Activities</h4> */}
            <CustomTab
              tabs={[
                {
                  id: 1,
                  label: "Access",
                  value: ACTIVITIES_TABS.access,
                },
                {
                  id: 2,
                  label: "Users",
                  value: ACTIVITIES_TABS.users,
                },
              ]}
              className={
                "w-full grid-cols-2 bg-transparent border-b rounded-none py-0"
              }
              itemClassName={
                "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold w-full"
              }
              onTabChange={onActivitiesTabChange}
              tab={activitiesTab}
              // onClick={(item: any) => setQuery(item)}
            />
          </div>

          {activitiesTab === "access" && (
            <div className="space-y-3">
              <Access permissions={permissions} />
            </div>
          )}
          {activitiesTab === "users" && (
            <MembersList filteredMembers={filteredMembers} view={false} />
          )}
        </div>
      </div>
    </div>
  );
};

export default RoleDetails;
