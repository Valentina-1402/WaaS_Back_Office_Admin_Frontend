"use client";
import AppNavbar from "@/components/app-navbar";
import { AppSidebar } from "@/components/app-sidebar";
// import { Sidebar } from '@/components/sidebar';

import Authenticated from "@/components/middleware";
import RouteGuard from "@/components/route-guard";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard showLayout={true}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <AppNavbar userWelcome="Welcome back" />
          <div className="flex flex-1 flex-col gap-4 py-4 px-10">
            <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min">
              {children}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </RouteGuard>
  );
}

export default Authenticated(DashboardLayout);
