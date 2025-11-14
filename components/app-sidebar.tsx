import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import EmbedlyLogo from "@/app/assets/svgs/EmbedlyLogo";
import DashboardIcon from "@/app/assets/svgs/DashboardIcon";
import OrganizatonIcon from "@/app/assets/svgs/Organization";
import TransactionsIcon from "@/app/assets/svgs/TransactionsIcon";
import WalletIcon from "@/app/assets/svgs/WalletIcon";
import TeamIcon from "@/app/assets/svgs/TeamIcon";
import ChargesIcon from "@/app/assets/svgs/ChargesIcon";
import { usePathname } from "next/navigation";
import routesPath from "@/utils/routes";
import Link from "next/link";
import { Separator } from "./ui/separator";
import LogoutIcon from "@/app/assets/svgs/LogoutIcon";
import SupportIcon from "@/app/assets/svgs/SupportIcon";
import DocumentationIcon from "@/app/assets/svgs/DocumentationIcon";
import { useAuthStore } from "@/lib/auth";
import { usePermissions } from "@/hooks/use-permissions";
import {
  PiChartLineDuotone,
  PiCoinVerticalDuotone,
  PiCreditCardDuotone,
  PiIdentificationBadgeDuotone,
  PiSquaresFourDuotone,
  PiUsersThreeDuotone,
  PiWalletDuotone,
  PiCreditCard,
  PiMonitorDuotone,
  PiMoneyWavyDuotone,
} from "react-icons/pi";
import Image from "next/image";
import embedly_logo from "@/app/assets/svgs/embedly_logo.svg";
const {
  DASHBOARD_ROUTE,
  TRANSACTIONS_ROUTE,
  WALLETS_ROUTE,
  TEAMS_MANAGEMENT_ROUTE,
  CHARGES_ROUTE,
  ORGANIZATIONS_ROUTE,
  SUPPORT_ROUTE,
  DOCUMENTATION_ROUTE,
} = routesPath;

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const path = usePathname();
  const { filteredNavigation } = usePermissions();

  // Icon mapping
  const getIcon = (title: string, isActive: boolean = false) => {
    const iconProps = { size: 20, color: isActive ? "#FFFFFF" : undefined };

    switch (title.toLowerCase()) {
      case "dashboard":
        return isActive ? (
          <PiSquaresFourDuotone {...iconProps} />
        ) : (
          <PiSquaresFourDuotone size={20} />
        );
      case "organizations":
        return isActive ? (
          <PiUsersThreeDuotone {...iconProps} />
        ) : (
          <PiUsersThreeDuotone size={20} />
        );
      case "transactions":
        return isActive ? (
          <PiChartLineDuotone {...iconProps} />
        ) : (
          <PiChartLineDuotone size={20} />
        );
      case "wallets":
        return isActive ? (
          <PiWalletDuotone {...iconProps} />
        ) : (
          <PiWalletDuotone size={20} />
        );
      case "charges":
        return isActive ? (
          <PiCoinVerticalDuotone {...iconProps} />
        ) : (
          <PiCoinVerticalDuotone size={20} />
        );
      case "cashback":
        return isActive ? (
          <PiMoneyWavyDuotone {...iconProps} />
        ) : (
          <PiMoneyWavyDuotone size={20} />
        );
      case "pos module":
        return isActive ? (
          <PiCreditCardDuotone {...iconProps} />
        ) : (
          <PiCreditCardDuotone size={20} />
        );
      case "payouts":
        return isActive ? (
          <PiMoneyWavyDuotone {...iconProps} />
        ) : (
          <PiMoneyWavyDuotone size={20} />
        );
      case "cards":
        return isActive ? (
          <PiCreditCard {...iconProps} />
        ) : (
          <PiCreditCard size={20} />
        );
      case "teams management":
        return isActive ? (
          <PiIdentificationBadgeDuotone {...iconProps} />
        ) : (
          <PiIdentificationBadgeDuotone size={20} />
        );
      case "reconciliation":
        return isActive ? (
          <PiMonitorDuotone {...iconProps} />
        ) : (
          <PiMonitorDuotone size={20} />
        );
      case "documentation":
        return isActive ? (
          <DocumentationIcon color="#725AC1" />
        ) : (
          <DocumentationIcon color="#7E7E7E" />
        );
      case "customer support":
        return isActive ? (
          <SupportIcon color="#725AC1" />
        ) : (
          <SupportIcon color="#7E7E7E" />
        );
      case "logout":
        return <LogoutIcon color="#7E7E7E" />;
      default:
        return null;
    }
  };

  const data = {
    navMain: [
      {
        title: "Building Your Application",
        url: "#",
        items: filteredNavigation.mainItems.map((item) => ({
          title: item.title,
          icon: getIcon(item.title),
          iconActive: getIcon(item.title, true),
          url: item.url,
          isActive: path.startsWith(item.url),
        })),
        bottomItems: filteredNavigation.bottomItems.map((item) => ({
          title: item.title,
          icon: getIcon(item.title),
          iconActive: getIcon(item.title, true),
          url: item.url,
          isActive: item.url ? path === item.url : false,
        })),
      },
    ],
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader className="flex items-center justify-center pt-4">
        <Image src={embedly_logo} alt="embedly logo" />
      </SidebarHeader>
      <SidebarContent className=" pt-8 px-3">
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupContent>
              <SidebarMenu>
                <div className="mb-40">
                  {item.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <Link href={item.url}>
                        <SidebarMenuButton
                          asChild
                          isActive={item.isActive}
                          className={"px-3 py-6 rounded-xl mb-1"}
                        >
                          <div>
                            <div>
                              {item.isActive ? item.iconActive : item.icon}
                            </div>
                            {item.title}
                          </div>
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  ))}
                </div>
                <Separator />
                <div className="mt-7">
                  {item.bottomItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      {item.title === "Logout" ? (
                        <SidebarMenuButton
                          asChild
                          className={"px-3 py-6 rounded-xl cursor-pointer"}
                          onClick={() => useAuthStore.getState().logout?.()}
                        >
                          <div>
                            <div>
                              {item.isActive ? item.iconActive : item.icon}
                            </div>
                            {item.title}
                          </div>
                        </SidebarMenuButton>
                      ) : (
                        <Link href={item.url ?? ""}>
                          <SidebarMenuButton
                            asChild
                            isActive={item.isActive}
                            className={"px-3 py-6 rounded-xl"}
                          >
                            <div>
                              <div>
                                {item.isActive ? item.iconActive : item.icon}
                              </div>
                              {item.title}
                            </div>
                          </SidebarMenuButton>
                        </Link>
                      )}
                    </SidebarMenuItem>
                  ))}
                </div>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
