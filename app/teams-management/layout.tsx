"use client";
import AppNavbar from "@/components/app-navbar";
import { AppSidebar } from "@/components/app-sidebar";
import Authenticated from "@/components/middleware";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

function TeamsManagementLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppNavbar userWelcome="Welcome back" />
        <div className="flex flex-1 flex-col gap-4 py-4">
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default Authenticated(TeamsManagementLayout);
