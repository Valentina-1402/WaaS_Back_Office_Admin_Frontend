import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

interface InfoCardProps {
  icon: string;
  label: string;
  value: string;
  className?: string;
}

export function InfoCard({
  icon,
  label,
  value,
  className = "",
}: InfoCardProps) {
  return (
    <Card className={`bg-white border-none shadow-sm ${className}`}>
      <CardContent className="p-4 flex items-center gap-3">
        <Image src={icon} alt={label} width={20} height={20} />
        <div>
          <p className="text-xs text-[#47536C] font-medium">{label}</p>
          <p className="font-semibold text-sm">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
