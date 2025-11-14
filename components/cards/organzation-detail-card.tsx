import { Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import BuildingIcon from "@/app/assets/svgs/BuildingIcon";
import { formatNumber } from "@/utils/helpers";

interface OrganizationDetailsCardProps {
  organizationBalance: string;
  customerBalance: string;
}

export function OrganizationDetailCard({
  organizationBalance,
  customerBalance,
}: OrganizationDetailsCardProps) {
  return (
    <Card className="bg-[#F0F0F0] border-none shadow-sm rounded-[15px]">
      <CardContent className="p-5 flex flex-col justify-between h-full">
        <div>
          <h2 className="text-primary-text font-medium mb-1 text-sm">
            Organisation Bal.
          </h2>
          <p className="font-semibold text-lg">
            {`₦ ${formatNumber(organizationBalance)}`}
          </p>
        </div>
        <div>
          <h2 className="text-primary-text font-medium mb-1 text-sm">
            Customer Bal.
          </h2>
          <p className="font-semibold text-lg">
            {`₦ ${formatNumber(customerBalance)}`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
