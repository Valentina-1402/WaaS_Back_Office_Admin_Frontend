import avatar from "@/app/assets/avatar.svg";
import { Card, CardContent } from "@/components/ui/card";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";
import Image from "next/image";
import { Avatar, AvatarFallback } from "../ui/avatar";

interface OrganizationDetailsCardProps {
  ownerName: string;
  userId: string;
  email: string;
}

export function OwnerDetailsCard({
  ownerName,
  userId,
  email,
}: OrganizationDetailsCardProps) {
  return (
    <Card className="bg-[#F9F8FF] border-none shadow-sm rounded-[15px]">
      <CardContent className="p-6">
        <h2 className="font-semibold mb-4">Owner Details</h2>

        <p className="text-gray-500 text-xs mb-4">
          User ID: <span className="text-primary-text">{userId ?? "--"}</span>
        </p>

        <div className="flex items-center gap-4 mt-7">
          <Avatar className="w-14 h-14">
            <AvatarFallback className="bg-gray-500 text-white capitalize">
              {`${ownerName?.[0] ?? "-"}`}{" "}
              {`${ownerName?.split(" ")?.[1]?.[0] ?? "-"}`}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-primary-text font-bold capitalize">
              {ownerName ?? "--"}
            </h3>
            <p className="text-sm text-primary-text">{email ?? "--"}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
