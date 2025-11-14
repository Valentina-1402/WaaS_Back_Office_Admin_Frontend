"use client";

import React, { useMemo, useState } from "react";

import { getDebitCardsColumnsDefinition } from "@/components/tables/monitoring-table/debit-cards-column-definition";
import MonitoringTable from "@/components/tables/monitoring-table/monitoring-table";
import MonitoringStatsSection from "./monitoring-stat-section";
import {
  useExportAllDebitCardTransactions,
  useGetAllDebitCardTransactions,
  useGetDebitCardTransactionsTotal,
} from "@/hooks/use-monitoring";
import useQueryParams from "@/hooks/useQueryParams";
import moment from "moment";
import { FileTypeProps } from "@/types/dictionary";
import { handleFileExport } from "@/utils/handleExportHandler";

const DebitCardTabContent = () => {
  const { getQueryParam } = useQueryParams();

  const date = getQueryParam("date");
  const search = getQueryParam("search");
  const page = getQueryParam("Page");
  const pageSize = getQueryParam("PageSize");

  const { data: counts } = useGetDebitCardTransactionsTotal({
    date: date,
  });
  const { data, isLoading } = useGetAllDebitCardTransactions({
    date: date,
    search,
    page: Number(page),
    pageSize: Number(pageSize),
  });
  const { mutate: exportFile, isPending } = useExportAllDebitCardTransactions();

  const columns = useMemo(() => getDebitCardsColumnsDefinition(), []);

  const stats = [
    {
      title: "TOTAL Card Transactions",
      count: counts?.data?.totalCardRequestCount || 0,
    },
    {
      title: "Total Amount in Card Transactions",
      count: counts?.data?.totalCardRequestAmount || 0,
    },
    {
      title: "Successful Card Transactions",
      count: counts?.data?.totalSuccessfulCardRequestCount || 0,
    },
    {
      title: "Failed Card Transactions",
      count: counts?.data?.totalFailedCardRequestCount || 0,
    },
  ];

  const transformedCardTableData =
    data?.data?.data?.map((card: any) => {
      const status =
        (card?.requestType === "40" &&
          card?.response2?.toLowerCase() === "ok") ||
        card.requestType === "01"
          ? true
          : false;

      return {
        id: card?.id,
        stan: card?.stan,
        rrn: card?.rrn,
        organisationId: card?.organizationId,
        amount: card.amount,
        accountNumber: card?.accountNumber || "N/A",
        createdAt:
          new Date(card?.createdAt).toLocaleDateString("en-GB") || "N/A",
        date: moment(card?.createdAt).format("DD MMM, YYYY"),
        time: moment(card?.createdAt).format("hh:mm a"),
        transactionRef: card?.transactionReference || "N/A",
        requestType: card?.requestType || "N/A",
        requestTypeName: card?.requestTypeName || "N/A",
        description: card?.description || "N/A",
        status,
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
          handleFileExport(response, "debit-card-transactions", fileType);
        },
        onError: () => {},
      }
    );
  };

  const tableData = {
    data: transformedCardTableData,
    pageCount: data?.data?.totalPages,
    currentPage: data?.data?.page,
    totalCount: data?.data?.totalCount,
    itemsCount: data?.data?.totalCount,
    isLoading,
    handleExport,
    isExporting: isPending,
  };

  return (
    <div className="pt-6">
      <MonitoringStatsSection data={stats} />
      <div className="w-full overflow-x-auto">
        <MonitoringTable tableData={tableData} columns={columns} />
      </div>
    </div>
  );
};

export default DebitCardTabContent;
