import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronDown } from "lucide-react";

interface DashboardHeaderProps {
  title?: string;
  description?: string;
}

export default function DashboardHeader({
  title = "Hi, {admin name}",
  description = "An overview of your account activities with analytics.",
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="text-primary-text text-sm">{description}</p>
      </div>
    </div>
  );
}
