import { useEffect, useState } from "react";

const useHandleSelectionState = (rowSelection: any, table: any) => {
  const [selectedRows, setSelectedRows] = useState<any>();

  useEffect(() => {
    const handleSelectionState = (selections: any) => {
      setSelectedRows((prev: any[]) =>
        Object.keys(selections).map(
          (key) =>
            table.getSelectedRowModel().rowsById[key]?.original ||
            prev.find((row) => row._id === key)
        )
      );
    };
    handleSelectionState(rowSelection);
  }, [rowSelection]);

  return selectedRows;
};

export default useHandleSelectionState;
