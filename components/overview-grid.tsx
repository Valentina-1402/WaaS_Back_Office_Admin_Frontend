import { Building } from "lucide-react";
import oval from "@/app/assets/oval.svg";
import Image from "next/image";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";
import OverviewGridSkeleton from "./skeletons/overview-grid-skeleton";

interface StatsProps {
  label: string;
  value: number | string;
  color?: string;
  bg?: string;
  iconColor?: string;
  icon?: any;
}
interface OverviewGridProps {
  stats: StatsProps[];
  loading?: boolean;
  showIcon?: boolean;
}

export default function OverviewGrid({
  loading,
  stats,
  showIcon = true,
}: OverviewGridProps) {
  return (
    <>
      {loading ? (
        <OverviewGridSkeleton />
      ) : (
        <div className="bg-white p-6 border-gray-300 border-b rounded-lg">
          <div className="flex flex-wrap">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`w-full sm:w-1/2 md:w-1/2 lg:w-1/4 py-4 px-2 border-gray-300
          ${index % 2 === 0 ? "sm:pr-2" : "sm:pl-2"}
          ${index < stats.length - 1 ? "sm:border-b md:border-b-0" : ""}
          ${index !== stats.length - 1 || index % 2 !== 1 ? "lg:border-r" : ""}
        `}
              >
                <div className="flex gap-x-2 justify-center sm:justify-start">
                  <div>
                    <h2 className="text-2xl font-medium my-2">{stat.value}</h2>
                    <p className="text-xs font-medium">
                      {stat.label.toUpperCase()}
                    </p>
                  </div>
                  {showIcon && (
                    <div className="flex flex-col justify-between items-center">
                      <div className={`p-2 w-fit rounded-full ${stat.bg}`}>
                        {stat?.icon ?? <BuildingIcon color={stat.iconColor} />}
                      </div>
                      <Image src={oval} alt="oval" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
