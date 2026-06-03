"use client";
import React from "react";
import { useAuthStore } from "@/store/auth.store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { STORAGE_KEYS, UserRole } from "@/lib/constants";

interface PermissionGuardProps {
  children: React.ReactNode;
}

export function PermissionGuard({ children }: PermissionGuardProps) {
  const { permissions, _hasHydrated, user } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  const token = useMemo(() => {
    if (!_hasHydrated) return undefined;
    return Cookies.get(STORAGE_KEYS.TOKEN);
  }, [_hasHydrated]);

  // 1. Calculate authorization status during render
  const isAuthorized = useMemo(() => {
    if (!_hasHydrated) return "checking";
    if (!token) return "checking";

    // Allow access to root pages
    if (pathname === "/" || pathname === "/dashboard") return "authorized";

    // Allow Super Admin and PSA to bypass permission route guard
    const isSuperAdminOrPSA =
      user?.role?.slug === UserRole.SUPER_ADMIN || user?.role?.slug === UserRole.PSA;

    if (isSuperAdminOrPSA) return "authorized";

    // Check permissions if they exist
    if (permissions) {
      const hasPermission = permissions.some((p) => {
        if (!p.isActive) return false;
        
        const matchesUrl = p.url && (pathname === p.url || pathname.startsWith(`${p.url}/`));
        const matchesSlug = p.slug && (pathname === p.slug || pathname.startsWith(`${p.slug}/`));
        
        return matchesUrl || matchesSlug;
      });

      return hasPermission ? "authorized" : "unauthorized";
    }

    // Default to checking if we have a token but no permissions yet
    return "checking";
  }, [pathname, permissions, token, _hasHydrated, user]);

  // 2. Handle side effects (redirection) in useEffect
  useEffect(() => {
    if (!_hasHydrated) return;

    if (isAuthorized === "unauthorized") {
      toast.error("You do not have permission to access this page.");
      router.push("/");
    } else if (!token) {
      const timeout = setTimeout(() => {
        if (!token) {
          router.push("/login");
        }
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [isAuthorized, token, router, _hasHydrated]);

  // 3. Render logic
  if (isAuthorized === "checking") {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-sm text-muted-foreground">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (isAuthorized === "unauthorized") {
    return null;
  }

  return <>{children}</>;
}
