import { Button } from "@/components/ui/button";
import { formatKey } from "@/utils/helpers";
import React, { useMemo } from "react";

interface AccessProps {
  permissions: any;
}

const Access = ({ permissions }: AccessProps) => {
  return (
    <div className="grid gap-y-8">
      {Object.entries(permissions).map(([name, access]: any) => {
        // console.log(access);
        return (
          <div key={name} className="flex items-center justify-between">
            <p className="text-primary-text font-medium">
              {name === "*" ? "Access to all modules" : name}
            </p>
            <div>
              {access.read && (
                <Button
                  variant="outline"
                  className="py-4 px-6 rounded-[15px] h-full flex items-center gap-2 border-[#B1ABA0]"
                >
                  View access
                </Button>
              )}
              {access.edit && (
                <Button
                  variant="outline"
                  className="py-4 px-6 rounded-[15px] h-full flex items-center gap-2 border-[#B1ABA0]"
                >
                  Edit access
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Access;
