"use client";
import routesPath from "@/utils/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { filesData, transactionData } from "../data";
import { AllFilesTable } from "@/components/tables/files-table/all-files-table";
import { getFilesColumns } from "@/components/tables/files-table/files-table-column";
import { useQueryState } from "nuqs";
import {
  useApproveBusinessName,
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
import NameModificationModal from "@/components/modal/name-modification-modal";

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
  refetchOrganization?: any;
}

const BusinessName = ({
  organizationDetails,
  refetchOrganization,
}: FilesProps) => {
  const router = useRouter();
  const [table, setTable] = useState<any>();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
  const [openModificationOpen, setOpenModificationOpen] = useState(false);

  const {
    approveBusinessName,
    isLoading: isLoadingApprove,
    isError: isErrorApprove,
    isSuccess,
  } = useApproveBusinessName(organizationId);

  const organizationsData = [
    {
      id: 1,
      label: "Business Name",
      value: organizationDetails?.data?.name,
    },
    {
      id: 2,
      label: "Business Short Name",
      value: organizationDetails?.data?.businessShortName,
    },
    {
      id: 3,
      label: "Business Email Address",
      value: organizationDetails?.data?.email,
    },
    {
      id: 4,
      label: "Business Address",
      value: organizationDetails?.data?.address,
    },

    {
      id: 5,
      label: "CAC No.",
      value: organizationDetails?.data?.registrationNumber,
    },

    { id: 6, label: "TIN", value: organizationDetails?.data?.tin },
  ];

  const handleApprove = () => {
    approveBusinessName({ isApproved: true });
  };

  const disableActionButton =
    organizationDetails?.data?.businessShortName?.length < 1 ||
    organizationDetails?.data?.isBusinessShortNameVerified
      ? true
      : false;

  useEffect(() => {
    if (isSuccess) {
      setIsApproveModalOpen(false);
      toast.success("Documents approved successfully.");
      refetchOrganization();
    }
  }, [isSuccess]);

  return (
    <div>
      <ConfirmModal
        open={isApproveModalOpen}
        onOpenChange={setIsApproveModalOpen}
        onConfirm={handleApprove}
        title="Are you sure you want to approve this business short name?"
        confirmText="Approve"
        cancelText="Cancel"
        isLoading={isLoadingApprove}
        icon={<PiCheckFatDuotone size={25} color="hsl(var(--primary))" />}
        confirmButtonClassName="bg-[#037921] hover:bg-[#037921]"
      />
      {/* <ConfirmModal
        open={isDeclineModalOpen}
        onOpenChange={setIsDeclineModalOpen}
        onConfirm={handleApprove}
        title="Are you sure you want to decline this business short name?"
        confirmText="Decline"
        cancelText="Cancel"
        isLoading={isLoadingApprove}
        icon={<PiCheckFatDuotone size={25} color="hsl(var(--destructive))" />}
        confirmButtonClassName="bg-red-600 hover:bg-red-700"
      /> */}
      <NameModificationModal
        open={openModificationOpen}
        onOpenChange={setOpenModificationOpen}
        refetchOrganization={refetchOrganization}
        title={"Reject Short Name"}
        confirmText={"Reject"}
        onConfirm={() => {
          alert("Modification requested!");
        }}
      />
      <h3 className="font-semibold text-[#4E4E4E] mb-8 uppercase">
        Organisation details
      </h3>
      <div className="flex items-center justify-end mb-8">
        <div className="flex items-center gap-x-2">
          <Button
            className="bg-[#037921] rounded-[15px] px-6"
            onClick={() => setIsApproveModalOpen(true)}
            disabled={disableActionButton}
          >
            Approve Short Name
          </Button>
          <Button
            className="bg-destructive rounded-[15px] px-6"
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
            <div className="border border-[#D4D4D4] p-4 rounded-[15px] min-h-14">
              <p className="text-[#747474] text-sm font-medium capitalize">
                {item?.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessName;
