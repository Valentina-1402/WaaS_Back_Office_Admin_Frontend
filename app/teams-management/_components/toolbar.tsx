import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React, { useState } from "react";
import {
  PiFunnelDuotone,
  PiPlusCircleDuotone,
  PiUsersThreeDuotone,
} from "react-icons/pi";

interface ToolbarProps {
  addButton: boolean;
  buttonTitle: string;
  searchQuery: string;
  count?: number | string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  buttonAction: React.Dispatch<React.SetStateAction<boolean>>;
}
const Toolbar = ({
  addButton,
  buttonTitle,
  searchQuery,
  setSearchQuery,
  count,
  buttonAction,
}: ToolbarProps) => {
  return (
    <div className="py-6 mb-12">
      <div className="flex items-center gap-x-2 mb-2">
        <PiUsersThreeDuotone size={20} />
        <h2 className="text-lg font-semibold">{count}</h2>
      </div>
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm h-full">
          <Search className="absolute left-3 top-8 transform -translate-y-1/2 text-gray-400 w-4 h-" />
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-6 rounded-[15px] border-[#B1ABA0]"
          />
        </div>
        {/* <Button
          variant="outline"
          className="py-4 px-6 rounded-[15px] h-full flex items-center gap-2 border-[#B1ABA0]"
        >
          Filters
          <PiFunnelDuotone size={20} />
        </Button> */}
        {addButton && (
          <Button
            className="py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1"
            onClick={() => buttonAction(true)}
          >
            {buttonTitle}
            <PiPlusCircleDuotone size={20} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Toolbar;
