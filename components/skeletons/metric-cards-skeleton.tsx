import React from "react";
import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

type Props = {};

const MetricCardsSkeleton = (props: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card
          key={index}
          className="p-6 rounded-[12px] border border-[#E4E4E4]"
        >
          <div className="grid gap-y-2">
            <Skeleton className="h-3.5 w-[9.4375rem] bg-gray-200 rounded" />
            <Skeleton className="h-7 w-[3rem]  bg-gray-200 rounded" />
            <div className="inline-flex gap-2 items-center">
              <Skeleton className="h-3.5 w-[4rem] bg-gray-200 rounded" />
              <Skeleton className="h-[0.0625rem] w-2 bg-gray-200 rounded" />
              <Skeleton className="h-3.5 w-[4rem] bg-gray-200 rounded" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default MetricCardsSkeleton;
