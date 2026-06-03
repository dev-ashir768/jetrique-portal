import * as LucideIcons from "lucide-react";
import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { PermissionDataType } from "@/types/auth.types";

export function NavMain({ menus }: { menus: PermissionDataType[] }) {
  const pathname = usePathname();

  // Helper to get Lucide icon component from string
  const getIcon = (name: string): LucideIcon => {
    if (!name) return LucideIcons.HelpCircle;
    const iconName = name.charAt(0).toUpperCase() + name.slice(1);
    const icons = LucideIcons as unknown as Record<string, LucideIcon>;
    return (icons[name] || icons[iconName] || LucideIcons.Home) as LucideIcon;
  };

  // Build the menu hierarchy (parent-child) if the data is flat
  const menuTree = React.useMemo(() => {
    const roots = menus.filter(
      (m) => m.parentId === 0 || m.parentId === null
    );
    return roots.map((parent) => ({
      ...parent,
      children: menus.filter((m) => m.parentId === parent.id),
    }));
  }, [menus]);

  return (
    <SidebarGroup>
      <SidebarMenu>
        {menuTree.map((item) => {
          const Icon = getIcon(item.icon);
          const hasChildren = item.children && item.children.length > 0;
          
          // Determine if this menu or any of its children are active
          const isParentActive =
            pathname === item.url ||
            (item.url !== "/" && pathname.startsWith(item.url)) ||
            item.children.some((child) => pathname === child.url);

          if (!hasChildren) {
            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.name}
                  isActive={isParentActive}
                >
                  <Link href={item.url || "/"}>
                    <Icon className="size-4" />
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }

          return (
            <Collapsible
              key={item.id}
              asChild
              defaultOpen={isParentActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={item.name} isActive={isParentActive}>
                    <Icon className="size-4" />
                    <span>{item.name}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.children.map((subItem) => {
                      const isSubActive = pathname === subItem.url;
                      return (
                        <SidebarMenuSubItem key={subItem.id}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={isSubActive}
                          >
                            <Link href={subItem.url || "/"}>
                              <span>{subItem.name}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function NavMainSkeleton() {
  return (
    <SidebarGroup className="py-0">
      <SidebarMenu>
        {Array.from({ length: 6 }).map((_, i) => (
          <SidebarMenuItem key={i}>
            <div className="flex h-9 w-full items-center gap-3 px-3">
              <Skeleton className="h-4 w-4 shrink-0 rounded-sm" />
              <Skeleton className="h-4 w-[60%] rounded-sm" />
            </div>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
