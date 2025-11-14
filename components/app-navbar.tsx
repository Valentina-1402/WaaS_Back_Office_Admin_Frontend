import React, { useState } from "react";
import { SidebarTrigger } from "./ui/sidebar";
import { Separator } from "./ui/separator";
import { FaRegBell } from "react-icons/fa6";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { GrCaretDown } from "react-icons/gr";
import { useGetLoggedInUser } from "@/hooks/use-auth";
import Image from "next/image";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/auth";
import { PiBellSimpleDuotone, PiCaretDownDuotone } from "react-icons/pi";

interface AppNavbarProps {
  userWelcome: string;
}
const AppNavbar = ({ userWelcome }: AppNavbarProps) => {
  const { user } = useGetLoggedInUser();
  const [exportOpen, setExportOpen] = useState(false);

  // export menu items
  const exportItems = [
    {
      id: 1,
      title: "Logout",
      value: "logout",
      onClick: () => {
        useAuthStore.getState().logout?.();
      },
    },
  ];

  return (
    <header className="flex h-14 shrink-0 items-center gap-2">
      <div className="flex flex-1 items-center gap-2 px-4 md:px-10">
        <SidebarTrigger className="-ml-1" />
        <div className="w-full flex items-center justify-between">
          <p className="text-muted-foreground font-semibold text-sm">
            {userWelcome}
          </p>
          <div className="flex items-center gap-x-4">
            <PiBellSimpleDuotone size={20} color="hsl(var(--primary))" />
            <div className="flex gap-x-1 items-center">
              <HiOutlineUserCircle size={30} />
              <div className="hidden md:block">
                <p className="font-semibold text-primary-text">
                  {user?.data?.username}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.data?.emailAddress}
                </p>
              </div>
              <Popover open={exportOpen} onOpenChange={setExportOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="default"
                    className="bg-transparent hover:bg-transparent"
                  >
                    <PiCaretDownDuotone size={20} color="hsl(var(--primary))" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-80 border-gray-200 rounded-[5px]"
                  align="start"
                >
                  <div className="grid">
                    {exportItems?.map((item: any) => (
                      <div
                        className={cn(
                          "flex py-2 gap-x-3 cursor-pointer hover:bg-secondary-foreground p-2 rounded-[10px]"
                        )}
                        onClick={() => item.onClick()}
                        key={item.id}
                      >
                        {item.icon && <Image src={item.icon} alt="" />}
                        <p className="text-sm"> {item.title}</p>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppNavbar;
