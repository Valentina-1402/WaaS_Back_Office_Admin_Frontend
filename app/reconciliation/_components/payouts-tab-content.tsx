"use client";

import MonitoringTable from "@/components/tables/monitoring-table/monitoring-table";
import { getPayoutsColumnsDefinition } from "@/components/tables/monitoring-table/payouts-column-definition";
import React, { useEffect, useMemo, useState } from "react";
import MonitoringStatsSection from "./monitoring-stat-section";
import {
  useExportAllPayouts,
  useGetAllPayouts,
  useGetPayoutsTotal,
} from "@/hooks/use-monitoring";
import PayoutsTransactionDetailsModal from "./payouts-details-modal";
import { formatNumber } from "@/utils/helpers";
import useQueryParams from "@/hooks/useQueryParams";
import moment from "moment";
import { FileTypeProps } from "@/types/dictionary";
import { handleFileExport } from "@/utils/handleExportHandler";

const PayoutsTabContent = () => {
  const [openTransactionModal, setOpenTransactionModal] = useState(false);
  const [transactionId, setTransactionId] = useState<string | undefined>("");

  const { getQueryParam, setQueryParams } = useQueryParams();

  const date = getQueryParam("date");
  const search = getQueryParam("search");
  const page = getQueryParam("Page");
  const pageSize = getQueryParam("PageSize");

  const { data: payoutsStat } = useGetPayoutsTotal({ date });
  const { data: payoutsData, isLoading } = useGetAllPayouts({
    date,
    search,
    page: Number(page),
    pageSize: Number(pageSize),
  });

  const { mutate: exportFile, isPending } = useExportAllPayouts();

  useEffect(() => {
    const isPageMissing = !page || isNaN(Number(page)) || Number(page) < 1;
    const isPageSizeMissing =
      !pageSize || isNaN(Number(pageSize)) || Number(pageSize) < 1;

    console.log("I got here");
    console.log({ isPageMissing, isPageSizeMissing });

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

  const moreDropdownMenu = [
    {
      id: 1,
      title: "View",
      value: "view",
      onClick: (item: { id: string; status: string }) => {
        setOpenTransactionModal(true);
        setTransactionId(item?.id);
      },
    },
  ];

  const columns = useMemo(
    () =>
      getPayoutsColumnsDefinition({
        moreDropdownMenu,
      }),
    []
  );

  const transformedPayoutTableData =
    payoutsData?.data?.data?.map((payout: any) => {
      const providerDetails = JSON.parse(
        payout?.providerResponseDetails || "{}"
      );

      return {
        id: payout?.id,
        organisationId: payout?.organizationId,
        sessionId: payout?.sessionId,
        debitAccount: payout?.debitAccountNumber || "N/A",
        debitAccountName: payout?.debitAccountName || "N/A",
        beneficiaryAccount: payout?.beneficiaryAccountNumber || "N/A",
        beneficiaryAccountName: payout?.beneficiaryAccountName || "N/A",
        date: moment(payout?.createdAt).format("DD MMM, YYYY"),
        time: moment(payout?.createdAt).format("hh:mm a"),
        amount: payout.amount,
        responseCode: payout?.providerResponseCode || "N/A",
        status: payout?.status || "N/A",
        transactionRef: payout?.waasReference || "N/A",
        paymentRef: payout?.paymentReference || "N/A",
        remark: payout?.remark || "N/A",
        providerSessionId: providerDetails?.session_id || "N/A",
        providerResponseDetails: payout?.providerResponseDetails || "N/A",
      };
    }) || [];

  const handleExport = async (fileType: FileTypeProps) => {
    exportFile(
      {
        date,
        search,
        page: page,
        pageSize: pageSize,
        fileType,
      },
      {
        onSuccess: (response) => {
          handleFileExport(response, "payouts", fileType);
        },
        onError: () => {},
      }
    );
  };

  const tableData = {
    data: transformedPayoutTableData,
    pageCount: payoutsData?.data?.totalPages,
    currentPage: payoutsData?.data?.page,
    totalCount: payoutsData?.data?.totalCount,
    itemsCount: payoutsData?.data?.totalCount,
    isLoading,
    handleExport,
    isExporting: isPending,
  };

  const payoutStatsCount = [
    {
      title: "TOTAL Initiated Payout Count",
      count: payoutsStat?.data?.totalInitiatedPayoutCount || 0,
    },
    {
      title: "TOTAL Successful Payouts Count",
      count: payoutsStat?.data?.totalSuccessfulPayoutCount || 0,
    },
    {
      title: "TOTAL Failed Payouts Count",
      count: payoutsStat?.data?.totalFailedPayoutCount || 0,
    },
    {
      title: "TOTAL Successful PAYOUT AMOUNT",
      count: `N ${formatNumber(payoutsStat?.data?.totalPayoutAmount || 0)}`,
    },
  ];

  return (
    <div className="pt-6">
      <MonitoringStatsSection data={payoutStatsCount} />
      <div className="w-full overflow-x-auto">
        <MonitoringTable tableData={tableData} columns={columns} />
      </div>
      <PayoutsTransactionDetailsModal
        setOpen={setOpenTransactionModal}
        open={openTransactionModal}
        transactionId={transactionId}
      />
    </div>
  );
};

export default PayoutsTabContent;
