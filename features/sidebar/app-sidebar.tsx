"use client";

import * as React from "react";
import {
  LogOut,
  ChevronsUpDown,
  Sun,
  Moon,
  Monitor,
  type LucideIcon,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { useTheme } from "next-themes";

import { NavMain, NavMainSkeleton } from "@/features/sidebar/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
function getIcon(name: string): LucideIcon {
  const iconName = name.charAt(0).toUpperCase() + name.slice(1);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const icons = LucideIcons as Record<string, any>;
  const Icon = icons[name] || icons[iconName] || LucideIcons.Home;
  return Icon as LucideIcon;
}

console.log(getIcon("Home"));

// ─── Brand Logo ──────────────────────────────────────────
function BrandLogo() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  return (
    <div className="flex items-center px-1 min-h-7">
      {/* <Logo variant={isCollapsed ? "collapsed" : "full"} height={22} /> */}
      <span className="text-sm font-semibold ml-2">
        {isCollapsed ? "J" : "Jetrique"}
      </span>
    </div>
  );
}

// ─── Theme Switcher ──────────────────────────────────────
function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { label: "Light", value: "light", icon: Sun },
    { label: "Dark", value: "dark", icon: Moon },
    { label: "System", value: "system", icon: Monitor },
  ];

  const current = themes.find((t) => t.value === theme) ?? themes[2];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton tooltip="Switch theme" className="justify-between">
          <div className="flex items-center gap-2">
            <current.icon className="h-4 w-4" />
            <span className="text-xs">{current.label}</span>
          </div>
          <ChevronsUpDown className="h-3 w-3 text-muted-foreground" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="start" className="w-36">
        {themes.map(({ label, value, icon: Icon }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => setTheme(value)}
            className={theme === value ? "bg-accent" : ""}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

import { useMeQueries } from "@/hooks/useMeQuery";
import { AuthMutations } from "../auth/hooks/auth.mutations";
import { MenuType } from "@/lib/constants";
import Cookies from "js-cookie";

// ─── App Sidebar ─────────────────────────────────────────
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [isHydrated, setIsHydrated] = React.useState(false);
  const { data: meData, isLoading: isMeLoading } = useMeQueries.MeListQuery();
  const { mutate: LogoutMutation } = AuthMutations.useLogout();

  const user = meData?.data?.userInfo;
  const permissions = meData?.data?.permissions;

  const refresh = Cookies.get("refresh-token");

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsHydrated(true);
  }, []);

  /* eslint-disable react-hooks/preserve-manual-memoization */
  const dynamicNav = React.useMemo(() => {
    if (!permissions) return [];

    const allowedMenus = permissions.filter((p) => p.type === MenuType.MENU);

    return allowedMenus;
  }, [permissions]);
  /* eslint-enable react-hooks/preserve-manual-memoization */

  console.log(dynamicNav);

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      {...props}
      className="border-none"
    >
      <SidebarHeader className="border-b border-sidebar-border px-2 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <BrandLogo />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="py-3">
        {!isHydrated || isMeLoading ? (
          <NavMainSkeleton />
        ) : (
          <NavMain menus={dynamicNav} />
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border py-3 px-0">
        {/* Theme Switcher */}
        <SidebarMenu className="px-2">
          <SidebarMenuItem>
            <ThemeSwitcher />
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarSeparator className="mx-0" />
        {/* User row with direct logout */}
        <SidebarMenu className="px-2">
          <SidebarMenuItem>
            <div className="flex w-full items-center gap-2 overflow-hidden rounded-md px-2! text-left outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-0! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 h-8 text-sm justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground select-none uppercase">
                  {user?.email?.substring(0, 2) || "U"}
                </div>
                <span className="text-xs whitespace-nowrap">{user?.email}</span>
              </div>
              <button
                type="submit"
                title="Log out"
                onClick={() => {
                  if (refresh) {
                    LogoutMutation(refresh);
                    localStorage.clear();
                  }
                }}
                className="group-data-[collapsible=icon]:hidden shrink-0 rounded-md p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
