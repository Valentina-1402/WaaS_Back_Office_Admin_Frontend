import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Search, Filter, Plus } from "lucide-react";
import {
  PiFunnelDuotone,
  PiPlusCircleDuotone,
  PiUsersThreeDuotone,
} from "react-icons/pi";

export default function TeamMembersSkeletonLoader() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-x-2 mb-2">
        <PiUsersThreeDuotone size={20} />
        <Skeleton className="h-6 w-32 bg-slate-200 rounded-sm" />
      </div>
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm h-full">
          <Search className="absolute left-3 top-8 transform -translate-y-1/2 text-gray-400 w-4 h-" />
          <Input
            placeholder="Search"
            disabled
            className="pl-10 py-6 rounded-[15px] border-[#B1ABA0]"
          />
        </div>
        <Button
          variant="outline"
          className="py-4 px-6 rounded-[15px] h-full flex items-center gap-2 border-[#B1ABA0]"
        >
          Filters
          <PiFunnelDuotone size={20} />
        </Button>

        <Button className="py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1">
          Add
          <PiPlusCircleDuotone size={20} />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Members List */}
        <div className="lg:col-span-2 space-y-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Skeleton className="w-12 h-12 rounded-full bg-slate-200" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 bg-slate-200" />
                  <Skeleton className="h-3 w-48 bg-slate-200" />
                </div>
              </div>
              <Skeleton className="h-8 w-12 bg-slate-200" />
            </div>
          ))}
        </div>

        {/* Member Detail Panel */}
        <div className="space-y-6">
          {/* Member Info */}
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton className="w-16 h-16 rounded-full bg-slate-200" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-28 bg-slate-200" />
                <Skeleton className="h-4 w-40 bg-slate-200" />
              </div>
            </div>

            <Skeleton className="h-6 w-24 rounded-full bg-slate-200" />

            <div className="flex gap-2">
              <Skeleton className="h-9 w-24 bg-slate-200" />
              <Skeleton className="h-9 w-16 bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
