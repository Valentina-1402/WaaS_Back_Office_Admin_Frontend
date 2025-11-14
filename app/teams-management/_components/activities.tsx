import { Button } from "@/components/ui/button";
import React, { SetStateAction } from "react";
import { PiCalendarBlankDuotone } from "react-icons/pi";

interface ActivitiesProps {
  activities: any[];
}

const Activities = ({ activities }: ActivitiesProps) => {
  return (
    <div>
      <div className="space-y-3">
        <Button
          variant="outline"
          className="py-4 px-6 rounded-[15px] h-full flex items-center gap-2 border-[#B1ABA0]"
        >
          Filters
          <PiCalendarBlankDuotone size={20} />{" "}
        </Button>
        <div className="divide-y divide-[#DFDFDF]">
          {activities.map((activity, index) => (
            <div key={index} className="text-sm">
              <div className="flex justify-between items-start py-4">
                <span className="text-primary-text">{activity.time}</span>
                <span className="text-primary-text flex-1 ml-4 font-semibold">
                  {activity.action}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Activities;
