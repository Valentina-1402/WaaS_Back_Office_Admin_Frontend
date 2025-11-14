import { Loader2 } from "lucide-react";
import React from "react";

const Loader = () => {
  return (
    <div className="flex h-[calc(100vh-20rem)] min-h-full w-full items-center justify-center">
      <Loader2 className="h-[3.75rem] w-[3.75rem] animate-spin" />
    </div>
  );
};

export default Loader;
