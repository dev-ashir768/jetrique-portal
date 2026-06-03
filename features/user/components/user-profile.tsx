"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { ChevronsUpDown, Key, Pencil } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/auth.store";
import UpdateProfile from "./update-profile";
import ChangePassword from "./change-password";

const UserProfile = () => {
  // ============ Hooks ============ \\
  const { user } = useAuthStore();
  const { isMobile } = useSidebar();
  const [isHydrated, setIsHydrated] = React.useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = React.useState(false);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = React.useState(false);


  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="flex items-center gap-2 px-0 w-41.25 h-12">
        <Skeleton className="h-8.5 w-8.5 rounded-md shrink-0" />
        <div className="flex flex-1 flex-col gap-1">
          <Skeleton className="h-4 w-24 rounded" />
          <Skeleton className="h-3 w-32 rounded" />
        </div>
      </div>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="lg"
            className="px-0! hover:bg-transparent focus-visible:ring-0 [&[data-state=open]>svg]:rotate-180 "
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground select-none uppercase">
                {user?.email?.substring(0, 2) || "A"}
              </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              
              <span className="truncate font-medium capitalize">
                {user?.fullName}
              </span>
              <span className="truncate text-xs">{user?.email}</span>
            </div>
            <ChevronsUpDown className="ml-auto size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-(--radix-dropdown-menu-trigger-width) min-w-52.5 rounded-md border-0 shadow-[0px_2px_8px_0px_rgba(99,99,99,0.2)]"
          side={isMobile ? "bottom" : "bottom"}
          align="end"
          sideOffset={4}
        >
          <DropdownMenuGroup>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={() => setIsPasswordDialogOpen(true)}
            >
              <Key />
              Change Password
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={() => setIsProfileDialogOpen(true)}
            >
              <Pencil />
              Update Profile
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <UpdateProfile
        open={isProfileDialogOpen}
        onOpenChange={setIsProfileDialogOpen}
      />

      <ChangePassword
        open={isPasswordDialogOpen}
        onOpenChange={setIsPasswordDialogOpen}
      />
    </>
  );
};

export default UserProfile;
