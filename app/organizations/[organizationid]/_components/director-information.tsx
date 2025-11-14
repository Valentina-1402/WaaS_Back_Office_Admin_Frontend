import { AllFilesTable } from "@/components/tables/files-table/all-files-table";
import { getFilesColumns } from "@/components/tables/files-table/files-table-column";
import { Dictionary } from "@/types/dictionary";
import { formatKey } from "@/utils/helpers";
import moment from "moment";
import React, { useMemo } from "react";

interface DirectorInformationProps {
  data?: Dictionary;
  isLoadingDirectorFiles?: boolean;
  moreDropdownMenu?: any;
  setDropdownItem?: any;
}
const DirectorInformation = ({
  data,
  isLoadingDirectorFiles,
  moreDropdownMenu,
  setDropdownItem,
}: DirectorInformationProps) => {
  const directorData = [
    {
      id: 1,
      label: "Director First Name",
      value: data?.firstName ?? "-",
    },
    {
      id: 2,
      label: "Director Last Name",
      value: data?.lastName ?? "-",
    },
    {
      id: 3,
      label: "Director Nationality",
      value: data?.nationality ?? "-",
    },

    {
      id: 4,
      label: "Director BVN",
      value: data?.bvn ?? "-",
    },

    {
      id: 5,
      label: "Director NIN",
      value: data?.nin ?? "-",
    },
  ];

  const mapDirectorFilesData = useMemo(() => {
    const files = data;

    const excludes = ["bvn", "nin", "nationality", "firstName", "lastName"];

    return files
      ? Object.entries(files)
          ?.filter(([key]) => !excludes.includes(key))
          ?.map(([key, item]: [string, any]) => ({
            id: key,
            fileName: { name: formatKey(key), url: item?.url },
            type: item?.type,
            uploadedBy: item?.uploadedBy || "-",
            dateUploaded: moment(item?.dateUploaded).format("YYYY-MM-DD"),
            url: item?.url,
          }))
      : [];
  }, [data]);

  const tableData = {
    data: mapDirectorFilesData || [],
    isLoading: isLoadingDirectorFiles,
    // pageCount: 3,
    // itemsCount: 20,
    // currentPage: 2,
    //   setPage,
    //   setSelectedRows: setSelectedRows,
    //   table: table,
  };

  const columns = useMemo(
    () => getFilesColumns({ moreDropdownMenu, setDropdownItem }),
    []
  );

  return (
    <div>
      <h3 className="font-semibold text-[#4E4E4E] mb-8 uppercase">
        Director Information
      </h3>
      <div className="grid grid-cols-4 gap-6 mb-8">
        {directorData.map((item) => (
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
      <AllFilesTable tableData={tableData} columns={columns} />
    </div>
  );
};

export default DirectorInformation;
