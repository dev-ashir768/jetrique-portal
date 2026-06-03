import React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/sidebar/app-sidebar";
import { PermissionGuard } from "@/components/auth/permission-guard";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <PermissionGuard>
        <AppSidebar />
        <SidebarInset>
          <div className="flex flex-1 flex-col contain-inline-size">
            {children}
          </div>
        </SidebarInset>
      </PermissionGuard>
    </SidebarProvider>
  );
};

export default DashboardLayout;
