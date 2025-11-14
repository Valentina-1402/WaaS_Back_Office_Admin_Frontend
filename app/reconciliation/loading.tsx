import { Loader2 } from "lucide-react";
import React from "react";

const ReconciliationPageLoader = () => {
  return (
    <div className="flex h-[calc(100dvh-20rem)] min-h-full w-full items-center justify-center">
      <Loader2 className="h-[3.75rem] w-[3.75rem] animate-spin" />
    </div>
  );
};

export default ReconciliationPageLoader;
