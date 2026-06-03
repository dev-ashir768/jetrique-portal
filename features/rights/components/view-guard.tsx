'use client';

import React from 'react';
import { usePagePermission } from '../hooks/usePagePermission';
import { usePathname } from 'next/navigation';
import Unauthorized from '@/components/shared/unauthorized';
import { useAuthStore } from '@/store/auth.store';

interface ViewGuardProps {
  children: React.ReactNode;
}

const ViewGuard: React.FC<ViewGuardProps> = ({ children }) => {
  const pathname = usePathname();
  const { canView, canEdit, canCreate, canDelete, isSuperAdminOrPSA } =
    usePagePermission(pathname);
  const { _hasHydrated } = useAuthStore();

  if (!_hasHydrated) {
    return null;
  }

  if (isSuperAdminOrPSA) {
    return <>{children}</>;
  }

  if (
    canView !== '1' &&
    canEdit !== '1' &&
    canCreate !== '1' &&
    canDelete !== '1'
  ) {
    return <Unauthorized />;
  }

  return <>{children}</>;
};

export default ViewGuard;
