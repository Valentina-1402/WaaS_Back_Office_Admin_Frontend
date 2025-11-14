import { Skeleton } from "@/components/ui/skeleton";

export default function OverviewGridSkeleton() {
  // Create an array of placeholders to match the typical stats display
  const placeholders = Array(3).fill(null);

  return (
    <div className="flex justify-between bg-white p-6 border-gray-300 border-b rounded-lg">
      {placeholders.map((_, index) => (
        <div
          key={index}
          className="flex flex-col last:items-end first:items-start items-center w-1/4 border-r border-gray-300 last:border-r-0"
        >
          <div className="flex gap-x-2">
            <div>
              <Skeleton className="h-8 w-16 my-2 bg-gray-200" />
              <Skeleton className="h-4 w-24 bg-gray-200" />
            </div>
            <div className="flex flex-col justify-between items-center">
              <Skeleton className="h-10 w-10 rounded-full bg-gray-200" />
              <Skeleton className="h-2 w-2 mt-2 rounded-full bg-gray-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
