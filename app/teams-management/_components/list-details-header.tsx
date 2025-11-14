import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getRoleBadgeColor } from "@/utils/helpers";
import { X } from "lucide-react";
import React from "react";

// Helper function to check if a role is SuperAdmin or Admin
const isAdminRole = (role: string): boolean => {
  if (!role) return false;
  const roleLower = role.toLowerCase();
  return (
    roleLower === "superadmin" ||
    roleLower === "admin" ||
    roleLower.includes("super admin") ||
    roleLower.includes("admin")
  );
};

// Helper function to check if current user can deactivate target user
const canDeactivateUser = (currentUserRole: string, targetUserRole: string): boolean => {
  // If target user is not an admin role, anyone can deactivate them
  if (!isAdminRole(targetUserRole)) {
    return true;
  }
  
  // If target user is an admin role, only super admin can deactivate them
  const currentRoleLower = currentUserRole?.toLowerCase();
  const targetRoleLower = targetUserRole?.toLowerCase();
  
  // Super admin cannot deactivate other super admins
  if (targetRoleLower === "superadmin" || targetRoleLower?.includes("super admin")) {
    return false;
  }
  
  // Only super admin can deactivate admin users
  return currentRoleLower === "superadmin" || currentRoleLower?.includes("super admin");
};

interface ListDetailsHeaderProps {
  setShowSidebar: React.Dispatch<React.SetStateAction<any>>;
  selectedMember: any;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  currentUserRole: string;
}

const ListDetailsHeader = ({
  selectedMember,
  setShowSidebar,
  setIsModalOpen,
  currentUserRole,
}: ListDetailsHeaderProps) => {
  const canDeactivate = canDeactivateUser(currentUserRole, selectedMember.role);

  return (
    <div>
      <div className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage
                src={selectedMember.avatar || "/placeholder.svg"}
                alt={selectedMember.name}
              />
              <AvatarFallback className="bg-slate-300">
                {selectedMember.name
                  .split(" ")
                  .map((n: any[]) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div>
              <h3 className="text-primary-text text-sm font-semibold">
                {selectedMember.name}
              </h3>
              <p className="text-xs text-gray-500">{selectedMember.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!canDeactivate}
              className={`py-4 px-6 rounded-[15px] h-full flex items-center gap-x-1 ${
                selectedMember.isActive
                  ? "border-red-500 text-red-500"
                  : "border-green-500 text-green-500"
              } hover:bg-transparent ${
                !canDeactivate
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
              onClick={() => {
                if (canDeactivate) {
                  setIsModalOpen(true);
                }
              }}
            >
              {selectedMember.isActive ? "Deactivate" : "Activate"}
            </Button>

            {/* <Button className="py-4 px-6 rounded-[15px] h-full bg-primary text-white flex items-center gap-x-1">
              Edit
            </Button> */}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4"
          onClick={() => setShowSidebar(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
      {/* Role Assignment */}
      <div className="flex items-center gap-x-3">
        <Badge
          className={`${getRoleBadgeColor(
            selectedMember.role
          )} text-xs font-medium`}
        >
          {selectedMember.role}
        </Badge>
        {/* <div className="flex items-center justify-end">
          <div
            className={`w-2.5 h-2.5 rounded-full border-2 border-white  ${
              selectedMember.status === "online"
                ? "bg-green-500"
                : "bg-gray-400"
            }`}
          />
          <p className="text-[10px]">Online</p>
        </div> */}
      </div>
    </div>
  );
};

export default ListDetailsHeader;
