"use client";
import routesPath from "@/utils/routes";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { filesData, transactionData } from "../data";
import { AllFilesTable } from "@/components/tables/files-table/all-files-table";
import { getFilesColumns } from "@/components/tables/files-table/files-table-column";
import moment from "moment";

const { CUSTOMER_ROUTE } = routesPath;

interface MapFilesDataProps {
  id: number;
  fileName: string;
  type: string;
  uploadedBy: string;
  status: string;
  dateUploaded: string;
}

const Files = () => {
  const router = useRouter();
  const [table, setTable] = useState<any>();
  const [selectedRows, setSelectedRows] = useState([]);

  const mapFilesData = useMemo(
    () =>
      filesData
        ? filesData?.map((item: MapFilesDataProps) => {
            return {
              id: item.id,
              fileName: item.fileName,
              type: item.type,
              uploadedBy: item.uploadedBy,
              status: item.status,
              dateUploaded:
                moment(item.dateUploaded).format("DD MMM. YYYY hh:mma") ?? "-",
            };
          })
        : [],
    []
  );

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View file",
      value: "view",
      onClick: (item: string) => {
        // router.push(`${CUSTOMER_ROUTE}/${item}`);
      },
    },
    {
      id: 2,
      title: "Download file",
      value: "download",
      onClick: (item: any) => {},
    },
  ];

  const tableData = {
    data: mapFilesData || [],
    pageCount: 3,
    itemsCount: 20,
    currentPage: 2,
    setSelectedRows: setSelectedRows,
    table: table,
  };

  const columns = useMemo(
    () =>
      getFilesColumns({
        moreDropdownMenu,
      }),
    []
  );

  return (
    <div>
      <AllFilesTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Files;
