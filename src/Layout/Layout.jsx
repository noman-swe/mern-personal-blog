import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import { Outlet } from "react-router-dom";
import AppSidebar from "@/components/fucntional-pages/AppSidebar";
import Topbar from "@/components/fucntional-pages/Topbar";

const Layout = () => {
  return (
    <SidebarProvider>
      <Topbar />
      <AppSidebar />
      <main>
        <Outlet />

      </main>
    </SidebarProvider>
  );
};

export default Layout;
