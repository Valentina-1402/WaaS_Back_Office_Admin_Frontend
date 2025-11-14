import React, { useEffect, useMemo } from "react";
import { AllAuditLogsTable } from "@/components/tables/teams-table/all-audit-logs-table";
import { getAuditLogsColumns } from "@/components/tables/teams-table/audit-logs-table-column";
import { useQueryState } from "nuqs";
import { useUsersActivityLog } from "@/hooks/use-user";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { FileTypeProps } from "@/types/dictionary";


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

const AuditLogs = () => {
  const searchParams = useSearchParams();

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "25",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const currentPage = searchParams.get("Page") || page;

  const { userActivities, isLoading, error, refetch } = useUsersActivityLog({
    Page: page,
    PageSize: pageSize,
    Search: search,
    start: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
    end:
      endDate || startDate
        ? moment(endDate || startDate).format("YYYY-MM-DD")
        : undefined,
  });

  const handleExport = async (fileType: string) => {
    try {
      const exportParams: any = {
        Page: page,
        PageSize: pageSize,
        fileExt: fileType as FileTypeProps,
      };

      if (startDate) {
        exportParams.start = moment(startDate).format("YYYY-MM-DD");
      }
      if (endDate || startDate) {
        exportParams.end = moment(endDate || startDate).format(
          "YYYY-MM-DD"
        );
      }
      await apiClient.users.exportAuditLogs(exportParams);
      toast.success("Download started");
    } catch (err) {
      console.log(err);
      toast.error("Failed to export file");
    }
  };

  const mapActivityData = useMemo(
    () =>
      userActivities?.data?.data
        ? userActivities?.data?.data?.map(
            (item: UserActivityProps, idx: any) => {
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
            }
          )
        : [],
    [userActivities?.data?.data]
  );

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const columns = useMemo(() => getAuditLogsColumns(), []);

  const tableData = {
    data: mapActivityData || [],
    isLoading: isLoading,
    setStartDate,
    setEndDate,
    setPage,
    endDate,
    startDate,
    handleExport,
    pageCount: userActivities?.data?.totalPages,
    itemsCount: userActivities?.data?.totalCount,
    currentPage: userActivities?.data?.page,
  };

  return (
    <div className="w-full">
      <AllAuditLogsTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default AuditLogs;
