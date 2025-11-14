import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { addSpaceToCaps, getRoleBadgeColor } from "@/utils/helpers";
import React, { SetStateAction } from "react";

interface MembersListProps {
  filteredMembers: any[];
  setSelectedMember?: React.Dispatch<React.SetStateAction<any>>;
  setShowSidebar?: React.Dispatch<React.SetStateAction<any>>;
  view?: boolean;
}

const MembersList = ({
  filteredMembers,
  setSelectedMember = () => null,
  setShowSidebar = () => null,
  view,
}: MembersListProps) => {
  return (
    <div>
      <div className="divide-y divide-[#DFDFDF]">
        {filteredMembers?.map((member) => (
          <div
            key={member?.id}
            className="p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage
                      src={member?.avatar || "/placeholder.svg"}
                      alt={member?.name}
                    />
                    <AvatarFallback
                      className={`${getRoleBadgeColor(member.role)} text-white`}
                    >
                      {member?.name
                        ?.split(" ")
                        .map((n: any[]) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <p className="text-primary-text text-sm font-semibold">
                    {member?.name}
                  </p>
                  <div className="text-xs text-gray-500">{member.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* <div>
                  <Badge
                    className={`${getRoleBadgeColor(
                      member.role
                    )} text-xs font-medium`}
                  >
                    {addSpaceToCaps(member.role)}
                  </Badge>
                  <div className="flex items-center justify-end mt-2">
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 border-white ${
                        member.status === "online"
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}
                    />
                    <p className="text-[10px]">Online</p>
                  </div>
                </div> */}
                {view && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-transparent underline text-primary-text"
                    onClick={() => {
                      setSelectedMember(member);
                      setShowSidebar(true);
                    }}
                  >
                    View
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MembersList;
