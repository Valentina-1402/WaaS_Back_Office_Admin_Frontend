"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { filesData, transactionData } from "../data";
import { AllFilesTable } from "@/components/tables/files-table/all-files-table";
import { getFilesColumns } from "@/components/tables/files-table/files-table-column";
import { useQueryState } from "nuqs";
import {
  useApproveFiles,
  useBusinessDirectorFiles,
  useOrganizationFiles,
} from "@/hooks/use-file";
import moment from "moment";
import { Dictionary } from "@/types/dictionary";
import fat_check from "@/app/assets/fat_check.svg";
import { PiCheckFatDuotone } from "react-icons/pi";
import ConfirmModal from "@/components/modal/confirm-modal";
import DocumentModificationModal from "@/components/modal/document-modification-modal";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import DirectorInformation from "../_components/director-information";
import { formatKey } from "@/utils/helpers";

const { CUSTOMER_ROUTE } = routesPath;

interface MapFilesDataProps {
  id: number;
  fileName: string;
  type: string;
  uploadedBy: string;
  status: string;
  dateUploaded: string;
}

interface FilesProps {
  organizationDetails: Dictionary;
}

const Files = ({ organizationDetails }: FilesProps) => {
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

  // const { organizationFiles, isLoading, error } = useOrganizationFiles({
  //   Page: page,
  //   PageSize: pageSize,
  //   StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : "",
  //   EndDate: endDate ? moment(endDate).format("YYYY-MM-DD") : "",
  //   Search: search,
  //   organizationId,
  // });

  const {
    businessDirectorFiles,
    isLoading: isLoadingDirectorFiles,
    refetch,
  } = useBusinessDirectorFiles({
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

  const mapBusinessFilesData = useMemo(() => {
    const files = businessDirectorFiles?.data?.businessFiles;

    return files
      ? Object.entries(files)
          ?.filter(([key]) => key !== "isOrganizationFilesApproved")
          ?.filter(([key, item]) => item !== null && item !== undefined)
          ?.map(([key, item]: [string, any]) => ({
            id: key,
            fileName: {
              name: formatKey(key),
              url: item?.url,
            },
            type: item?.type,
            uploadedBy: item?.uploadedBy || "-",
            dateUploaded: moment(item?.dateUploaded)?.format("YYYY-MM-DD"),
            url: item?.url,
          }))
      : [];
  }, [businessDirectorFiles]);

  const organizationsData = [
    {
      id: 1,
      label: "Business Name",
      value: organizationDetails?.data?.name,
    },
    {
      id: 2,
      label: "Business Email Address",
      value: organizationDetails?.data?.email,
    },
    {
      id: 3,
      label: "Business Address",
      value: organizationDetails?.data?.address,
    },

    {
      id: 4,
      label: "CAC No.",
      value: organizationDetails?.data?.registrationNumber,
    },

    { id: 5, label: "TIN", value: organizationDetails?.data?.tin },
  ];

  // drop down menu items
  const moreDropdownMenu = [
    {
      id: 1,
      title: "View file",
      value: "view",
      onClick: (item: Dictionary) => {
        window.open(item?.url, "_blank");
      },
    },
    {
      id: 2,
      title: "Download file",
      value: "download",
      onClick: (item: Dictionary) => {
        const link = document.createElement("a");
        link.href = item?.url;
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
    mapBusinessFilesData.length < 1 ||
    null ||
    businessDirectorFiles?.data?.businessFiles?.isOrganizationFilesApproved
      ? true
      : false;

  useEffect(() => {
    if (isSuccess) {
      setIsApproveModalOpen(false);
      toast.success("Documents approved successfully.");
    }
  }, [isSuccess]);

  const tableData = {
    data: mapBusinessFilesData || [],
    isLoading: isLoadingDirectorFiles,
    // pageCount: 3,
    // itemsCount: 20,
    // currentPage: 2,
    setPage,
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
      <h3 className="font-semibold text-[#4E4E4E] mb-8 uppercase">
        Organisation details
      </h3>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-x-3">
          <div className="flex items-center gap-x-3">
            <svg
              width="18"
              height="16"
              viewBox="0 0 18 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.7664 12.5172C16.1163 12.1677 16.3547 11.7222 16.4514 11.2372C16.5481 10.7522 16.4987 10.2494 16.3096 9.79238C16.1204 9.3354 15.8 8.94479 15.3888 8.66997C14.9776 8.39514 14.4942 8.24845 13.9996 8.24845C13.505 8.24845 13.0216 8.39514 12.6104 8.66997C12.1992 8.94479 11.8788 9.3354 11.6896 9.79238C11.5005 10.2494 11.4512 10.7522 11.5478 11.2372C11.6445 11.7222 11.8829 12.1677 12.2328 12.5172C11.5756 12.9365 11.0988 13.5863 10.8961 14.3391C10.8534 14.4992 10.8761 14.6698 10.9592 14.8132C11.0423 14.9567 11.1789 15.0612 11.3391 15.1039C11.3916 15.1178 11.4457 15.1249 11.5 15.125C11.6378 15.125 11.7718 15.0793 11.881 14.9953C11.9902 14.9112 12.0686 14.7934 12.1039 14.6602C12.325 13.8297 13.1047 13.25 14 13.25C14.8953 13.25 15.675 13.8297 15.8961 14.6602C15.9159 14.7409 15.9516 14.8168 16.0011 14.8836C16.0505 14.9503 16.1128 15.0065 16.1843 15.0489C16.2558 15.0913 16.335 15.119 16.4173 15.1304C16.4996 15.1418 16.5834 15.1367 16.6637 15.1153C16.744 15.094 16.8192 15.0568 16.885 15.0061C16.9508 14.9553 17.0058 14.8919 17.0468 14.8196C17.0878 14.7473 17.1139 14.6676 17.1237 14.5851C17.1336 14.5026 17.1268 14.4189 17.1039 14.3391C16.901 13.5862 16.4239 12.9363 15.7664 12.5172ZM14 9.5C14.2472 9.5 14.4889 9.57331 14.6945 9.71066C14.9 9.84802 15.0602 10.0432 15.1548 10.2716C15.2495 10.5001 15.2742 10.7514 15.226 10.9939C15.1777 11.2363 15.0587 11.4591 14.8839 11.6339C14.7091 11.8087 14.4863 11.9278 14.2439 11.976C14.0014 12.0242 13.7501 11.9995 13.5216 11.9049C13.2932 11.8102 13.098 11.65 12.9607 11.4445C12.8233 11.2389 12.75 10.9972 12.75 10.75C12.75 10.4185 12.8817 10.1005 13.1161 9.86612C13.3505 9.6317 13.6685 9.5 14 9.5ZM17.125 3.875V6.375C17.125 6.54076 17.0592 6.69973 16.9419 6.81694C16.8247 6.93415 16.6658 7 16.5 7C16.3342 7 16.1753 6.93415 16.0581 6.81694C15.9408 6.69973 15.875 6.54076 15.875 6.375V3.875H9.20859C8.93824 3.87433 8.67528 3.78668 8.45859 3.625L6.29141 2H2.125V12.625H8.375C8.54076 12.625 8.69973 12.6908 8.81694 12.8081C8.93415 12.9253 9 13.0842 9 13.25C9 13.4158 8.93415 13.5747 8.81694 13.6919C8.69973 13.8092 8.54076 13.875 8.375 13.875H2.125C1.79348 13.875 1.47554 13.7433 1.24112 13.5089C1.0067 13.2745 0.875 12.9565 0.875 12.625V2C0.875 1.66848 1.0067 1.35054 1.24112 1.11612C1.47554 0.881696 1.79348 0.75 2.125 0.75H6.29141C6.56176 0.750671 6.82472 0.838324 7.04141 1L9.20859 2.625H15.875C16.2065 2.625 16.5245 2.7567 16.7589 2.99112C16.9933 3.22554 17.125 3.54348 17.125 3.875Z"
                fill="#725AC1"
              />
            </svg>

            <h3 className="font-medium text-base text-[#696969] leading-none mb-1">
              Know-Your-Customer (KYC) documents
            </h3>
          </div>
        </div>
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
      </div>
      <div className="grid grid-cols-4 gap-6 mb-8">
        {organizationsData.map((item) => (
          <div key={item.id} className="">
            <p className="text-sm text-primary-text mb-2">{item?.label}</p>
            <div className="border border-[#D4D4D4] p-4 rounded-[15px]">
              <p className="text-[#747474] text-sm font-medium">
                {item?.value}
              </p>
            </div>
          </div>
        ))}
      </div>
      <h3 className="font-semibold text-[#4E4E4E] mb-8 uppercase">
        BUsiness Documents
      </h3>
      <AllFilesTable tableData={tableData} columns={columns} />
      <div className="mt-4">
        {businessDirectorFiles?.data?.directors?.map(
          (item: { nin: React.Key | null | undefined }) => (
            <DirectorInformation
              key={item?.nin}
              data={item}
              isLoadingDirectorFiles={isLoadingDirectorFiles}
              moreDropdownMenu={moreDropdownMenu}
              setDropdownItem={setDropdownItem}
            />
          )
        )}
      </div>
    </div>
  );
};

export default Files;
