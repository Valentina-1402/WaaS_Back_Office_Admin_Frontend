"use client";

import { getInflowsColumnsDefinition } from "@/components/tables/monitoring-table/inflows-column-definition";
import MonitoringTable from "@/components/tables/monitoring-table/monitoring-table";
import React, { useEffect, useMemo, useState } from "react";
import MonitoringStatsSection from "./monitoring-stat-section";
import {
  useExportSuccessfulInflows,
  useGetAllSuccessfulInflows,
  useGetInflowsTotal,
} from "@/hooks/use-monitoring";
import { formatNumber } from "@/utils/helpers";
import useQueryParams from "@/hooks/useQueryParams";
import moment from "moment";
import { FileTypeProps } from "@/types/dictionary";
import { handleFileExport } from "@/utils/handleExportHandler";

const InflowsTabContent = () => {
  const { getQueryParam, setQueryParams } = useQueryParams();

  const date = getQueryParam("date");
  const search = getQueryParam("search");
  const page = getQueryParam("Page");
  const pageSize = getQueryParam("PageSize");

  const { data: inflowsMetrics } = useGetInflowsTotal({ date });
  const { data: inflowsData, isLoading } = useGetAllSuccessfulInflows({
    date,
    search,
    page: page,
    pageSize: pageSize,
  });
  const { mutate: exportFile, isPending } = useExportSuccessfulInflows();

  const inflowsColumns = useMemo(() => getInflowsColumnsDefinition(), []);

  const transformedInflowRowsData =
    inflowsData?.data?.data.map((inflow: any) => {
      return {
        sessionId: inflow?.id,
        organizationId: inflow?.organizationId,
        amount: formatNumber(inflow?.transactionAmount || 0),
        originatorAccount: inflow?.originatorAccountNumber,
        originatorName: inflow?.originatorAccountName,
        beneficiaryAccount: inflow?.beneficiaryAccountNumber,
        beneficiaryName: inflow?.beneficiaryAccountName,
        date: moment(inflow?.dateCreated).format("DD MMM, YYYY"),
        time: moment(inflow?.dateCreated).format("hh:mm a"),
        narration: inflow?.narration,
      };
    }) || [];

  const handleExport = async (fileType: FileTypeProps) => {
    exportFile(
      {
        date,
        search,
        page: Number(page),
        pageSize: Number(pageSize),
        fileType,
      },
      {
        onSuccess: (response) => {
          handleFileExport(response, "inflows", fileType);
        },
        onError: () => {},
      }
    );
  };

  useEffect(() => {
    const isPageMissing = !page || isNaN(Number(page)) || Number(page) < 1;
    const isPageSizeMissing =
      !pageSize || isNaN(Number(pageSize)) || Number(pageSize) < 1;

    if (isPageMissing || isPageSizeMissing) {
      setQueryParams(
        {
          Page: isPageMissing ? "1" : page,
          PageSize: isPageSizeMissing ? "100" : pageSize,
        },
        true
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tableData = {
    data: transformedInflowRowsData,
    pageCount: inflowsData?.data?.totalPages,
    currentPage: inflowsData?.data?.page,
    totalCount: inflowsData?.data?.totalCount,
    itemsCount: inflowsData?.data?.totalCount,
    handleExport: handleExport,
    isLoading,
    isExporting: isPending,
  };

  const statData = [
    {
      title: "Total Inflows Count",
      count: inflowsMetrics?.data?.totalInflowCount || 0,
    },
    {
      title: "Total Amount in Inflows",
      count: `N ${formatNumber(inflowsMetrics?.data?.totalInflowAmount || 0)}`,
    },
  ];

  return (
    <div className="pt-6">
      <MonitoringStatsSection data={statData} />
      <div className="w-full overflow-x-auto">
        <MonitoringTable tableData={tableData} columns={inflowsColumns} />
      </div>
    </div>
  );
};

export default InflowsTabContent;
