import { Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";

interface OrganizationDetailsCardProps {
  organizationName: string;
  organizationId: string;
  email: string;
}

export function OrganizationDetailsCard({
  organizationName,
  organizationId,
  email,
}: OrganizationDetailsCardProps) {
  return (
    <Card className="bg-[#F0F0F0] border-none shadow-sm rounded-[15px]">
      <CardContent className="p-6">
        <h2 className="font-semibold mb-4">Organisation Details</h2>

        <p className="text-gray-500 text-xs mb-4">
          Organization ID:{" "}
          <span className="text-primary-text">{organizationId}</span>
        </p>

        <div className="flex items-center gap-4 mt-7">
          <div className="w-12 h-12 rounded-full bg-[#a15555] flex items-center justify-center text-white">
            <BuildingIcon color="#fff" />
          </div>

          <div>
            <h3 className="text-primary-text font-bold">{organizationName}</h3>
            <p className="text-sm text-primary-text">{email}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
