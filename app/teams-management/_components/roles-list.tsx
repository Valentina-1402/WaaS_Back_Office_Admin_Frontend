import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getRoleBadgeColor } from "@/utils/helpers";
import React, { SetStateAction } from "react";

interface RolesListProps {
  filteredRoles: any[];
  setSelectedRoles: React.Dispatch<React.SetStateAction<any>>;
  setShowSidebar: React.Dispatch<React.SetStateAction<any>>;
}

const RolesList = ({
  filteredRoles,
  setSelectedRoles,
  setShowSidebar,
}: RolesListProps) => {
  const getPermissionBadgeColor = (permission: string) => {
    switch (permission) {
      case "all":
        return "bg-primary text-white hover:bg-primary";
      case "1":
        return "bg-[#47536C] text-white hover:bg-[#47536C]";
      case "3":
        return "bg-[#34B53A] text-white hover:bg-[#34B53A]";
      default:
        return "bg-[#47536C] text-white hover:bg-[#47536C]";
    }
  };

  return (
    <div>
      <div className="divide-y divide-[#DFDFDF]">
        {filteredRoles.map((role) => (
          <div key={role.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage
                      src={role.avatar || "/placeholder.svg"}
                      alt={role.name}
                    />
                    <AvatarFallback className="bg-slate-300">
                      {role.name
                        .split(" ")
                        .map((n: any[]) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <p className="text-primary-text text-sm font-semibold">
                    {role.name}
                  </p>
                  <div className="text-xs text-gray-500">{role.date}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div>
                  <Badge
                    className={`${getPermissionBadgeColor(
                      role.permissions.length
                    )} text-xs font-medium capitalize`}
                  >
                    {role.permissions.length} Roles & Permission
                  </Badge>
                  <div className="flex items-center justify-end mt-3 gap-x-1">
                    <p className="text-[10px]">{role.editAccess}</p>
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 border-white bg-green-500`}
                    />
                    <p className="text-[10px]">{role.viewAccess}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-transparent underline text-primary-text"
                  onClick={() => {
                    setSelectedRoles(role);
                    setShowSidebar(true);
                  }}
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RolesList;
