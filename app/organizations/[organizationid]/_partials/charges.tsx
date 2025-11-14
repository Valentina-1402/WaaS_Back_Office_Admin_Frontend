import WalletIcon from "@/app/assets/svgs/WalletIcon";
import AddChargesModal from "@/components/modal/add-charges-modal";
import EditChargesModal from "@/components/modal/edit-charges-modal";
import DeleteChargesModal from "@/components/modal/delete-charges-modal";
import ActivateDeactivateChargesModal from "@/components/modal/activate-deactivate-charges-modal";
import { AllChargesTable } from "@/components/tables/charges-table/all-charges-table";
import { getChargesColumns } from "@/components/tables/charges-table/charges-table-column";
import BorderlessTable from "@/components/tables/data-table/borderless-table";
import { useOrganizationCharges, useDeleteCharges, useActivateCharges } from "@/hooks/use-charges";
import { createColumnHelper } from "@tanstack/react-table";
import moment from "moment";
import { usePathname, useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { useEffect, useMemo, useState } from "react";

export type Charge = {
  id: string;
  status: string;
  cap: string;
  chargeType: string;
  percentage: string;
  amount: number;
  chargeService: string;
  currency: string;
  dateUpdated: string;
  dateCreated: string;
  organization: string;
};

const Charges = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const segments = pathname.split("/");
  const organizationId = segments[2]; // Extract the ID

  const [openAddCharges, setOpenAddCharges] = useState(false);
  const [openEditCharges, setOpenEditCharges] = useState(false);
  const [openDeleteCharges, setOpenDeleteCharges] = useState(false);
  const [openActivateDeactivateCharges, setOpenActivateDeactivateCharges] = useState(false);
  const [selectedCharge, setSelectedCharge] = useState<any>(null);

  // Manage query params using `nuqs`
  const [page, setPage] = useQueryState("Page", { defaultValue: "1" });
  const [pageSize, setPageSize] = useQueryState("PageSize", {
    defaultValue: "10",
  });

  const [startDate, setStartDate] = useQueryState("startDate");
  const [endDate, setEndDate] = useQueryState("endDate");

  const [selectedRows, setSelectedRows] = useState([]);

  const [search, setSearch] = useQueryState("Search", { defaultValue: "" });

  const currentPage = searchParams.get("Page") || page;
  const status = searchParams.get("status");

  const { organizationCharges, isLoading, error, refetch } =
    useOrganizationCharges({
      Page: page,
      PageSize: pageSize,
      StartDate: startDate ? moment(startDate).format("YYYY-MM-DD") : undefined,
      EndDate:
        endDate || startDate
          ? moment(endDate || startDate).format("YYYY-MM-DD")
          : undefined,
      Search: search,
      status: status,
      organizationId,
    });

  const { deleteCharges, isLoading: isDeleting, isSuccess: isDeleteSuccess } = useDeleteCharges();
  const { activateCharges, isLoading: isActivating, isSuccess: isActivateSuccess } = useActivateCharges();

  const mapChargesData = useMemo(
    () =>
      organizationCharges
        ? organizationCharges?.data?.data?.map((item: Charge) => {
            return {
              id: item?.id ?? "-",
              amount: item?.amount ?? "-",
              status: item?.status ?? "-",
              chargeService: item?.chargeService ?? "-",
              chargeType: item?.chargeType ?? "-",
              organization: item?.organization ?? "-",
              cap: item?.cap ?? "-",
              percentage: item?.percentage ?? "-",
              organizationName: item?.organization ?? "-",
              dateUpdated:
                moment(item?.dateUpdated).format("DD MMM. YYYY hh:mma") ?? "-",
              dateCreated:
                moment(item?.dateCreated).format("DD MMM. YYYY hh:mma") ?? "-",
            };
          })
        : [],
    [organizationCharges]
  );

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  // Handle delete success
  useEffect(() => {
    if (isDeleteSuccess) {
      setOpenDeleteCharges(false);
      setSelectedCharge(null);
      refetch();
    }
  }, [isDeleteSuccess, refetch]);

  // Handle activate/deactivate success
  useEffect(() => {
    if (isActivateSuccess) {
      refetch();
    }
  }, [isActivateSuccess, refetch]);

  // Reset selectedCharge when modals are closed
  useEffect(() => {
    if (!openEditCharges && !openDeleteCharges && !openActivateDeactivateCharges) {
      setSelectedCharge(null);
    }
  }, [openEditCharges, openDeleteCharges, openActivateDeactivateCharges]);

  const columnHelper = createColumnHelper<Charge>();

  // Dropdown menu items for charges
  const moreDropdownMenu = [
    {
      id: 1,
      title: "Edit Charges",
      value: "edit",
      onClick: (item: any) => {
        setSelectedCharge(item);
        setOpenEditCharges(true);
      },
    },
    {
      id: 2,
      title: (item: any) => item?.status?.toLowerCase() === "active" ? "Deactivate Charges" : "Activate Charges",
      value: "activate",
      onClick: (item: any) => {
        setSelectedCharge(item);
        setOpenActivateDeactivateCharges(true);
      },
      className: (item: any) => item?.status?.toLowerCase() === "active" 
        ? "text-orange-500 hover:text-orange-600 hover:bg-orange-50" 
        : "text-green-500 hover:text-green-600 hover:bg-green-50",
    },
    {
      id: 3,
      title: "Delete Charges",
      value: "delete",
      onClick: (item: any) => {
        setSelectedCharge(item);
        setOpenDeleteCharges(true);
      },
      className: "text-red-500 hover:text-red-600 hover:bg-red-50",
    },
  ];

  const handleActivateDeactivateCharge = () => {
    if (selectedCharge && organizationId) {
      const isActive = selectedCharge?.status?.toLowerCase() === "active";
      activateCharges({
        organizationId: organizationId,
        serviceName: selectedCharge.chargeService,
        isActive: !isActive,
      });
    }
  };

  useEffect(() => {
    if (isActivateSuccess) {
      setOpenActivateDeactivateCharges(false);
    }
  }, [isActivateSuccess]);

  const columns = useMemo(
    () =>
      getChargesColumns({
        moreDropdownMenu,
      }),
    []
  );

  // const columns = [
  //   columnHelper.accessor("service", {
  //     header: "Service",
  //     cell: (info) => info.getValue(),
  //   }),
  //   columnHelper.accessor("chargeNGN", {
  //     header: "Charge (NGN)",
  //     cell: (info) => info.getValue(),
  //   }),
  //   columnHelper.accessor("chargeUSD", {
  //     header: "Charge (USD)",
  //     cell: (info) => info.getValue(),
  //   }),
  //   columnHelper.accessor("period", {
  //     header: "Period",
  //     cell: (info) => info.getValue(),
  //   }),
  // ];

  const tableData = {
    data: mapChargesData || [],
    setPage,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    setOpenAction: setOpenAddCharges,
    pageCount: organizationCharges?.data?.totalPages,
    itemsCount: organizationCharges?.data?.totalCount,
    currentPage: organizationCharges?.data?.page,
    isLoading: isLoading,
    setSelectedRows,
  };

  const handleDeleteCharge = () => {
    if (organizationId) {
      deleteCharges({
        organizationId: organizationId,
        serviceName: selectedCharge.chargeService,
      });
    }
  };

  return (
    <div>
      <AddChargesModal
        open={openAddCharges}
        onOpenChange={setOpenAddCharges}
        onConfirm={() => null}
        title={"Add Charges"}
        refetchCharges={refetch}
        confirmText="Next"
      />
      <EditChargesModal
        open={openEditCharges}
        onOpenChange={setOpenEditCharges}
        onConfirm={() => null}
        title={"Edit Charges"}
        refetchCharges={refetch}
        selectedCharge={selectedCharge}
        confirmText="Update"
      />
      <DeleteChargesModal
        open={openDeleteCharges}
        onOpenChange={setOpenDeleteCharges}
        onConfirm={handleDeleteCharge}
        title="Are you sure you want to delete this charge?"
        description="By confirming this action, this charge will be permanently deleted and cannot be recovered."
        confirmText="Delete"
        cancelText="Cancel"
        isLoading={isDeleting}
      />
      <ActivateDeactivateChargesModal
        open={openActivateDeactivateCharges}
        onOpenChange={setOpenActivateDeactivateCharges}
        onConfirm={handleActivateDeactivateCharge}
        title={selectedCharge?.status?.toLowerCase() === "active" ? "Deactivate Charges" : "Activate Charges"}
        description={selectedCharge?.status?.toLowerCase() === "active" 
          ? "Are you sure you want to deactivate this charge? It will no longer be active for transactions."
          : "Are you sure you want to activate this charge? It will become active for transactions."
        }
        confirmText={selectedCharge?.status?.toLowerCase() === "active" ? "Deactivate" : "Activate"}
        isLoading={isActivating}
        isActivating={selectedCharge?.status?.toLowerCase() !== "active"}
        confirmButtonClassName={selectedCharge?.status?.toLowerCase() === "active" 
          ? "bg-red-600 hover:bg-red-700" 
          : "bg-primary hover:bg-primary"
        }
      />
      <AllChargesTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default Charges;
