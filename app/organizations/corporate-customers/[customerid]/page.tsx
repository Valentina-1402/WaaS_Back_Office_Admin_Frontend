"use client";
import { BreadcrumbNavigation } from "@/components/breadcrumb/breadcrumb-navigation";
import { SinglePageBreadCrumb } from "@/components/breadcrumb/single-page-breadcrumb";
import { CustomTab } from "@/components/tab/custom-tab";
import { Separator } from "@/components/ui/separator";
import { Dictionary } from "@/types/dictionary";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { SetStateAction, useEffect, useState } from "react";
import routesPath from "@/utils/routes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, FileText, Users, Building2 } from "lucide-react";
import moment from "moment";
import {
  useCorporateCustomerById,
  useCustomersById,
  useModificationRequest,
  useModificationRequests,
  useApproveCorporateCustomer,
  useVerifyDirectorKyc,
} from "@/hooks/use-customers";
import { Director } from "@/lib/mock-data/corporate-customers";
import { DirectorsTable } from "@/components/tables/directors-table";
import { ApprovalHistoryTable } from "@/components/tables/approval-history-table";
import { DocumentsTable } from "@/components/tables/documents-table";
import { DirectorDetailsModal } from "@/components/modal/director-details-modal";
import {
  CorporateCustomerApprovalModal,
  CorporateCustomerModificationModal,
} from "@/components/modal/corporate-customer-modals";
import { toast } from "sonner";

const { ORGANIZATIONS_ROUTE } = routesPath;

const TABS: Dictionary = {
  businessDetails: "businessDetails",
  directors: "directors",
  documents: "documents",
  approvalHistory: "approvalHistory",
};

const CorporateCustomerDetailPage = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const ui = searchParams.get("ui");
  const router = useRouter();

  const customerid = params?.customerid;
  const [tab, setTab] = useState<string>(ui || TABS.businessDetails);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [isModificationModalOpen, setIsModificationModalOpen] = useState(false);
  const [isDirectorDetailsModalOpen, setIsDirectorDetailsModalOpen] =
    useState(false);
  const [selectedDirector, setSelectedDirector] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { customer, isLoading, error, refetch } = useCustomersById(customerid);

  const {
    createModificationRequest,
    isLoading: isLoadingModification,
    isSuccess: isModificationSuccess,
  } = useModificationRequest();

  const {
    modificationRequests,
    isLoading: isLoadingApprovalHistory,
    error: approvalHistoryError,
    refetch: refetchApprovalHistory,
  } = useModificationRequests(customerid as string);

  const {
    verifyDirectorKyc,
    isLoading: isLoadingVerifyDirectorKyc,
    isSuccess: isSuccessVerifyDirectorKyc,
  } = useVerifyDirectorKyc();

  const {
    approveCorporateCustomer,
    isLoading: isLoadingApproval,
    isSuccess: isApprovalSuccess,
  } = useApproveCorporateCustomer();

  // Business details structure
  const businessDetails = {
    businessName: customer?.data?.corporateName || "N/A",
    rcNumber: customer?.data?.documents?.rcNumber || "N/A",
    tinNumber: customer?.data?.documents?.tin || "N/A",
    businessAddress: customer?.data?.address || "N/A",
    businessPhone: customer?.data?.phone || "N/A",
    businessEmail: customer?.data?.email || "N/A",
    businessRegistrationDate:
      moment(customer?.data?.utcDate).format("DD MMM. YYYY hh:mma") || "N/A",
  };

  // Get documents data from API response, filtering out null/empty URLs
  const documentsData = Object.entries(customer?.data?.documents || {})
    .filter(([key, url]) => url && url !== null && url !== "")
    .map(([key, url], index) => ({
      id: `${index + 1}`,
      documentName:
        key === "cac"
          ? "CAC Certificate"
          : key === "tiN_DOCUMENT"
          ? "TIN Document"
          : key === "boarD_RESOLUTION"
          ? "Board Resolution"
          : key === "utilitY_BILL"
          ? "Utility Bill"
          : key === "memart"
          ? "MEMART"
          : key === "scuml"
          ? "SCUML"
          : key.replace(/_/g, " ").toLowerCase(),
      documentUrl: url as string,
      dateSubmitted: "--",
      status:
        customer?.data?.isCorporateVerified === "Approved"
          ? ("verified" as const)
          : ("unverified" as const),
    }));

  // Get directors data from API response and add nationality
  const directorsData = (customer?.data?.corporateCustomerDirectors || []).map(
    (director: any) => ({
      ...director,
      // nationality: "Nigerian", // Default nationality since it's not in API response
      bvn: director.bvn || "-", // Sample BVN if not provided
      nin: director.nin || "-", // Sample NIN if not provided
      address: director.address || customer?.data?.address || "-",
      meterNumber: director.meterNumber || customer?.data?.meterNumber || "-",
    })
  );

  const onTabChange = (value: SetStateAction<string>) => {
    setTab(value);
  };

  const setQuery = (ui: any) => {
    return router.replace(`?ui=${ui}`);
  };

  const handleVerifyNin = async (director: any) => {
    try {
      await verifyDirectorKyc({
        directorId: director.id,
        verificationType: "nin",
      });
      // setIsNinVerified(true);
    } catch (error) {
      console.error("NIN verification error:", error);
    }
  };

  const handleVerifyBvn = async (director: any) => {
    try {
      await verifyDirectorKyc({
        directorId: director.id,
        verificationType: "bvn",
      });
      // setIsBvnVerified(true);
    } catch (error) {
      console.error("BVN verification error:", error);
    }
  };

  const handleVerifyAddress = async (director: any) => {
    try {
      await verifyDirectorKyc({
        directorId: director.id,
        verificationType: "address",
      });
    } catch (error) {
      console.error("Address verification error:", error);
    }
  };

  useEffect(() => {
    if (isSuccessVerifyDirectorKyc) {
      refetch();
      setIsDirectorDetailsModalOpen(false);
    }
  }, [isSuccessVerifyDirectorKyc]);

  const paths = [
    {
      label: "Corporate Customer",
      href: "/organizations?ui=customers&status=&customerType=corporate",
    },
    {
      label: "Customer Details",
      href: "",
      isCurrent: true,
    },
  ];

  useEffect(() => {
    if (!ui) {
      router.replace(`?ui=${TABS.businessDetails}`);
    }
  }, [ui]);

  useEffect(() => {
    if (isModificationSuccess) {
      setIsModificationModalOpen(false);
      refetchApprovalHistory(); // Refetch approval history after successful modification request
    }
  }, [isModificationSuccess, refetchApprovalHistory]);

  // Handle approval success
  useEffect(() => {
    if (isApprovalSuccess) {
      setIsApprovalModalOpen(false);
      // Refetch customer data to get updated status
      // The query will be invalidated automatically by the hook
    }
  }, [isApprovalSuccess]);

  const handleApproveVerification = () => {
    setIsApprovalModalOpen(true);
  };

  const handleRequestModification = () => {
    setIsModificationModalOpen(true);
  };

  const handleApprovalConfirm = async (data: { message: string }) => {
    try {
      await approveCorporateCustomer(customerid as string);
    } catch (error) {
      console.error("Error approving corporate customer:", error);
      // Error handling is done in the hook
    } finally {
      setIsProcessing(false);
    }
  };

  const handleModificationConfirm = async (data: { message: string }) => {
    if (!customerid) {
      toast.error("Customer ID is required");
      return;
    }

    try {
      await createModificationRequest({
        message: data.message,
        customerId: customerid as string,
      });
    } catch (error) {
      console.error("Error submitting modification request:", error);
      // Error handling is done in the hook
    }
  };

  const handleViewDirectorDetails = (director: any) => {
    setSelectedDirector(director);
    setIsDirectorDetailsModalOpen(true);
  };

  const getStatusFromVerification = (isCorporateVerified: string | null) => {
    if (isCorporateVerified === "ModificationRequested") {
      return "Modification Required";
    } else if (isCorporateVerified === "Approved") {
      return "Approved";
    } else {
      return "Pending";
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-[#EBF8EB] text-[#34B53A]";
      case "pending":
        return "bg-[#FFF7E5] text-[#FF9900]";
      case "modification required":
        return "bg-[#FEE2E2] text-[#EF4444]";
      default:
        return "bg-[#EDEEF1] text-[#47536C]";
    }
  };

  if (isLoading) {
    return (
      <div className="px-10 my-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">
              Loading corporate customer details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-10 my-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-red-600 mb-4">
              Failed to load corporate customer details
            </p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-10 my-8">
      <BreadcrumbNavigation paths={paths} onBack={() => router.back()} />

      <div className="mt-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {customer?.data?.corporateName || "--"}
              </h1>
              <Badge
                className={`px-3 py-1 text-sm font-medium ${getStatusStyles(
                  getStatusFromVerification(customer?.data?.isCorporateVerified)
                )}`}
              >
                {getStatusFromVerification(customer?.data?.isCorporateVerified)}
              </Badge>
            </div>
            <div className="text-sm text-gray-600">
              <p>
                Corporate Customer ID: {customer?.data?.userId || "Loading..."}
              </p>
              <p>
                Created:{" "}
                {customer?.data?.utcDate
                  ? moment(customer.data.utcDate).format("DD MMM. YYYY")
                  : "Loading..."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={handleApproveVerification}
              className="bg-[#037921] hover:bg-[#037921] text-white px-4 py-2 rounded-[12px]"
              disabled={customer?.data?.isCorporateVerified === "Approved"}
            >
              <Check className="w-4 h-4 mr-2" />
              Approve Verification
            </Button>
            <Button
              onClick={handleRequestModification}
              className="bg-primary hover:bg-primary text-white px-4 py-2 rounded-[12px]"
              disabled={customer?.data?.isCorporateVerified === "Approved"}
            >
              Request Modification
            </Button>
          </div>
        </div>

        <Separator className="my-8 bg-[#DFDFDF]" />

        <CustomTab
          tabs={[
            {
              id: 1,
              label: "Business Details",
              value: TABS.businessDetails,
            },
            {
              id: 2,
              label: "Directors",
              value: TABS.directors,
            },
            {
              id: 3,
              label: "Documents",
              value: TABS.documents,
            },
            {
              id: 4,
              label: "Approval History",
              value: TABS.approvalHistory,
            },
          ]}
          onTabChange={onTabChange}
          tab={tab}
          onClick={(item: any) => setQuery(item)}
          className="w-full grid-cols-4 bg-transparent border-b rounded-none py-0"
          itemClassName={
            "data-[state=active]:border-b data-[state=active]:rounded-[0px] data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:font-bold shadow-none"
          }
        />

        <div className="mt-7">
          {tab === TABS.businessDetails && (
            <div className="grid grid-cols-4 gap-6">
              {Object.entries(businessDetails).map(
                ([key, value]: [string, any]) => (
                  <div key={key} className="space-y-2">
                    <label className="text-sm text-primary-text capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </label>
                    <div className="">
                      <p className="text-gray-900 font-medium">{value}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          )}

          {tab === TABS.directors && (
            <div className="space-y-6">
              <DirectorsTable
                directors={directorsData}
                onViewDetails={handleViewDirectorDetails}
              />
            </div>
          )}

          {tab === TABS.documents && (
            <div className="space-y-6">
              {documentsData.length > 0 ? (
                <DocumentsTable documents={documentsData} />
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No Documents Available
                  </h3>
                  <p className="text-gray-500">
                    Corporate customer documents will be displayed here when
                    available
                  </p>
                </div>
              )}
            </div>
          )}

          {tab === TABS.approvalHistory && (
            <div className="space-y-6">
              {isLoadingApprovalHistory ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading approval history...</p>
                  </div>
                </div>
              ) : approvalHistoryError ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <p className="text-red-600 mb-4">
                      Failed to load approval history
                    </p>
                    <Button onClick={() => refetchApprovalHistory()}>
                      Retry
                    </Button>
                  </div>
                </div>
              ) : (
                <ApprovalHistoryTable
                  approvalHistory={modificationRequests?.data?.data || []}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <CorporateCustomerApprovalModal
        open={isApprovalModalOpen}
        onOpenChange={setIsApprovalModalOpen}
        onConfirm={handleApprovalConfirm}
        customerName={customer?.data?.corporateName}
        isLoading={isLoadingApproval}
      />

      <CorporateCustomerModificationModal
        open={isModificationModalOpen}
        onOpenChange={setIsModificationModalOpen}
        onConfirm={handleModificationConfirm}
        customerName={customer?.data?.corporateName}
        isLoading={isLoadingModification}
      />

      <DirectorDetailsModal
        isOpen={isDirectorDetailsModalOpen}
        onClose={() => {
          setIsDirectorDetailsModalOpen(false);
          setSelectedDirector(null);
        }}
        director={selectedDirector}
        isLoading={isLoadingVerifyDirectorKyc}
        handleVerifyNin={handleVerifyNin}
        handleVerifyBvn={handleVerifyBvn}
        handleVerifyAddress={handleVerifyAddress}
      />
    </div>
  );
};

export default CorporateCustomerDetailPage;
