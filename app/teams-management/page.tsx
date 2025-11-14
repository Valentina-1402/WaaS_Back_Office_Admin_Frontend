"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import { Dictionary } from "@/types/dictionary";
import { useQueryState } from "nuqs";
import { CustomTab } from "@/components/tab/custom-tab";
import { PiPlusCircleDuotone } from "react-icons/pi";
import { Button } from "@/components/ui/button";
import TeamMembers from "./_partials/team-members";
import RolesPermissions from "./_partials/role-permissions";
import AuditLogs from "./_partials/audit-logs";
import InviteMemberModal from "@/components/modal/invite-member";
import AddRoleModal from "@/components/modal/add-role-modal";
import { Tabs } from "@/components/ui/tabs";
import RouteGuard from "@/components/route-guard";

const TABS: Dictionary = {
  teamMembers: "teamMembers",
  rolesPermissions: "rolesPermissions",
  auditLogs: "auditLogs",
};

const TeamManagement = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const ui = searchParams.get("ui");

  const [tab, setTab] = useState<string>(ui || TABS.teamMembers);
  const [openInviteModal, setOpenInviteModal] = useState(false);
  const [openAddRoleModal, setOpenAddRoleModal] = useState(false);

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const [searchValue, setSearchValue] = useState(search);

  // Debounce search input before setting query param
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearch(searchValue || ""); // Ensure search resets properly
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  // useEffect(() => {
  //   if (!ui) {
  //     router.push(`?ui=${TABS.teamMembers}`);
  //   }
  // }, [ui]);

  return (
    <RouteGuard>
      <div className="mt-8">
        <InviteMemberModal
          open={openInviteModal}
          onOpenChange={setOpenInviteModal}
          onConfirm={() => null}
          title={"Invite Member"}
          // refetchInvite={refetch}
          confirmText="Next"
        />
        <AddRoleModal
          open={openAddRoleModal}
          onOpenChange={setOpenAddRoleModal}
          onConfirm={() => null}
          title={"Add Role"}
          confirmText="Add Role"
        />
        <div className="p-10 relative flex items-end justify-between">
          <div className="">
            <h2 className="text-3xl font-semibold mb-3 relative z-50">
              Team Management
            </h2>
            <p className="text-sm z-50 relative">
              Invite or manage members of your organization.
            </p>
          </div>
          <div className="flex gap-x-3">
            {/* <Button
              onClick={() => setOpenAddRoleModal(true)}
              className="py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1"
            >
              Add Role
              <PiPlusCircleDuotone size={20} />
            </Button> */}
            <Button
              onClick={() => setOpenInviteModal(true)}
              className="py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1"
            >
              Add Member
              <PiPlusCircleDuotone size={20} />
            </Button>
          </div>
        </div>
        <div className="px-10 my-8">
          <div className="min-h-screen">
            <div className="max-w-7xl mx-auto">
              <CustomTab
                tabs={[
                  {
                    id: 1,
                    label: "Team members",
                    value: TABS.teamMembers,
                    // icon: <PiBuildingsDuotone size={18} />,
                  },
                  {
                    id: 2,
                    label: "Member Roles",
                    value: TABS.rolesPermissions,
                    // icon: <PiUsersDuotone size={18} />,
                  },
                  {
                    id: 3,
                    label: "Audit Logs",
                    value: TABS.auditLogs,
                    // icon: <PiListMagnifyingGlassDuotone size={18} />,
                  },
                ]}
                className={
                  "w-full grid-cols-3 bg-transparent border-b rounded-none py-0"
                }
                itemClassName={
                  "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold w-full"
                }
                onTabChange={onTabChange}
                tab={tab}
                onClick={(item: any) => setQuery(item)}
              />
              <Tabs defaultValue="teamMembers" className="w-full">
                {(ui === TABS.teamMembers || ui === null) && <TeamMembers />}
                {ui === TABS.rolesPermissions && <RolesPermissions />}
                {ui === TABS.auditLogs && <AuditLogs />}
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </RouteGuard>
  );
};

export default TeamManagement;
