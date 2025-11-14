"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { Separator } from "@/components/ui/separator";
import { useUserActivityById, useUserById } from "@/hooks/use-user";
import routesPath from "@/utils/routes";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import { PiUserCircleThin } from "react-icons/pi";
import { AllUserActivityTable } from "@/components/tables/teams-table/all-user-activity-table";
import { getUserActivityColumns } from "@/components/tables/teams-table/user-activity-table-column";
import { useQueryState } from "nuqs";
import moment from "moment";
import ProfileSkeleton from "../_components/profile-skeleton";

const { TEAMS_MANAGEMENT_ROUTE } = routesPath;

interface UserActivityProps {
  createdBy: string;
  dateCreated: string;
  dateDeleted: string;
  dateUpdated: string;
  deletedBy: string;
  description: string;
  id: string;
  isActive: string;
  name: string;
  roleId: string;
  updatedBy: string;
  userId: string;
}

const TeamMemberpage = () => {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const currentPage = searchParams.get("Page") || page;

  const { userActivity, isLoading, error, refetch } = useUserActivityById({
    id: params?.id,
    Page: page,
    PageSize: pageSize,
    Search: search,
    start: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
    end:
      endDate || startDate
        ? moment(endDate || startDate).format("YYYY-MM-DD")
        : undefined,
  });

  const {
    user,
    isLoading: isLoadingUser,
    error: errorUser,
  } = useUserById(params?.id);

  const userData = user?.data;

  const paths = [
    {
      label: "Team Management",
      // href: router.back(),
      back: true,
      href: `/${TEAMS_MANAGEMENT_ROUTE}`,
    },
    {
      label: userData?.userName,
      href: "",
      isCurrent: true,
    },
  ];

  const mapActivityData = useMemo(
    () =>
      userActivity?.data?.data
        ? userActivity?.data?.data?.map((item: UserActivityProps, idx: any) => {
            return {
              createdBy: item?.createdBy,
              dateCreated:
                moment(item.dateCreated).format("DD MMM. YYYY hh:mma") ?? "-",
              dateDeleted:
                moment(item.dateDeleted).format("DD MMM. YYYY hh:mma") ?? "-",
              dateUpdated:
                moment(item.dateUpdated).format("DD MMM. YYYY hh:mma") ?? "-",
              deletedBy: item?.deletedBy,
              description: item?.description,
              id: item?.id + idx,
              isActive: item?.isActive,
              name: item?.name,
              roleId: item?.roleId,
              updatedBy: item?.updatedBy,
              userId: item?.userId,
            };
          })
        : [],
    [userActivity?.data?.data]
  );

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const tableData = {
    data: mapActivityData || [],
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    pageCount: userActivity?.data?.totalPages,
    itemsCount: userActivity?.data?.totalCount,
    currentPage: userActivity?.data?.page,
    isLoading: isLoading,
  };

  return (
    <div className="p-10">
      <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />
      {!userData ? (
        <ProfileSkeleton />
      ) : (
        <div className="flex items-end justify-between w-3/4 mb-6">
          <div className="flex items-center gap-x-4 mt-8">
            <PiUserCircleThin size={80} />
            <div>
              <p className="text-primary-text font-semibold text-lg">{`${userData?.firstName} ${userData?.lastName}`}</p>
              <p className="text-sm text-primary-text">{`${userData?.email}`}</p>
              <p className="text-sm text-primary-text">{`Joined: ${
                userData?.joined ?? "----"
              }`}</p>
            </div>
          </div>
          <div className="flex items-center gap-x-7">
            <div>
              <p className="text-sm text-primary-text mb-2">User ID</p>
              <div className="border border-[#D4D4D4] p-4 rounded-[15px] min-w-52">
                <p className="text-[#747474] text-sm font-medium">
                  {userData?.id}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-primary-text mb-2">Member role</p>
              <div className="border border-[#D4D4D4] p-4 rounded-[15px] min-w-52">
                <p className="text-[#747474] text-sm font-medium">
                  {userData?.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <Separator className="bg-[#D2D2D2]" />
      <div className="mt-10">
        <AllUserActivityTable
          tableData={tableData}
          columns={getUserActivityColumns()}
        />
      </div>
    </div>
  );
};

export default TeamMemberpage;
