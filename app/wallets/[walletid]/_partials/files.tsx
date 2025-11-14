"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { AllFilesTable } from "@/components/tables/files-table/all-files-table";
import { getFilesColumns } from "@/components/tables/files-table/files-table-column";
import { useQueryState } from "nuqs";
import { useApproveFiles, useOrganizationFiles } from "@/hooks/use-file";
import moment from "moment";
import { Dictionary } from "@/types/dictionary";
import fat_check from "@/app/assets/fat_check.svg";
import { PiCheckFatDuotone } from "react-icons/pi";
import ConfirmModal from "@/components/modal/confirm-modal";
import DocumentModificationModal from "@/components/modal/document-modification-modal";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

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
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });
  const currentPage = searchParams.get("Page") || page;

  const [selectedRows, setSelectedRows] = useState([]);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [openModificationOpen, setOpenModificationOpen] = useState(false);
  const [dropdownItem, setDropdownItem] = useState<Dictionary>({});
  const [selectedItem, setSelectedItem] = useState<Dictionary>({});

  const { organizationFiles, isLoading, error } = useOrganizationFiles({
    Page: page,
    PageSize: pageSize,
    StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
    EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
    Search: search,
    organizationId,
  });

  const {
    approveFile,
    isLoading: isLoadingApprove,
    isError: isErrorApprove,
    isSuccess,
  } = useApproveFiles(organizationId);

  const mapFilesData = useMemo(() => {
    const files = organizationFiles?.data;

    return files
      ? Object.entries(files)
          ?.filter(([key]) => key !== "isOrganizationFilesApproved")
          ?.map(([key, item]: [string, any]) => ({
            id: key,
            fileName: { name: item.filename, url: item.url },
            type: item.type,
            uploadedBy: item.uploadedBy || "-",
            dateUploaded: moment(item.dateUploaded).format("YYYY-MM-DD"),
            url: item.url,
          }))
      : [];
  }, [organizationFiles]);

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View file",
      value: "view",
      onClick: (item: Dictionary) => {
        window.open(item.url, "_blank");
      },
    },
    {
      id: 2,
      title: "Download file",
      value: "download",
      onClick: (item: Dictionary) => {
        const link = document.createElement("a");
        link.href = item.url;
        link.setAttribute("download", item.name); // optional
        document.body.appendChild(link);
        link.click();
        link.remove();
      },
    },
  ];

  const handleApprove = () => {
    approveFile({ isApproved: true });
  };

  const disableActionButton =
    mapFilesData.length < 1 ||
    null ||
    organizationFiles?.data?.isOrganizationFilesApproved
      ? true
      : false;

  useEffect(() => {
    if (isSuccess) {
      setIsApproveModalOpen(false);
      toast.success("Documents approved successfully.");
    }
  }, [isSuccess]);
  const tableData = {
    data: mapFilesData || [],
    isLoading: isLoading,
    // pageCount: 3,
    // itemsCount: 20,
    // currentPage: 2,
    setPage,
    action: (
      <div className="flex items-center gap-x-2">
        <Button
          className="bg-[#037921] rounded-[15px] px-6"
          onClick={() => setIsApproveModalOpen(true)}
          disabled={disableActionButton}
        >
          Approve Verification
        </Button>
        <Button
          className="bg-primary rounded-[15px] px-6"
          onClick={() => setOpenModificationOpen(true)}
          disabled={disableActionButton}
        >
          Request Modification
        </Button>
      </div>
    ),
    setSelectedRows: setSelectedRows,
    table: table,
  };

  const columns = useMemo(
    () =>
      getFilesColumns({
        moreDropdownMenu,
        setDropdownItem,
      }),
    []
  );

  return (
    <div>
      <ConfirmModal
        open={isApproveModalOpen}
        onOpenChange={setIsApproveModalOpen}
        onConfirm={handleApprove}
        title="Are you sure you want to approve this document?"
        confirmText="Confirm"
        cancelText="Cancel"
        isLoading={isLoadingApprove}
        icon={<PiCheckFatDuotone size={25} color="hsl(var(--primary))" />}
        confirmButtonClassName="bg-[#037921] hover:bg-[#037921]"
      />
      <DocumentModificationModal
        open={openModificationOpen}
        onOpenChange={setOpenModificationOpen}
        onConfirm={() => {
          alert("Modification requested!");
        }}
      />
      <AllFilesTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Files;
