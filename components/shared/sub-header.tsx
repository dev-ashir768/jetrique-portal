'use client';

import React, { useCallback } from 'react';
import { Button } from '../ui/button';
import { ArrowBigLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SubHeaderProps {
  title: string;
  children?: React.ReactNode;
}

const SubHeader = ({ title, children }: SubHeaderProps) => {
  const router = useRouter();

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2 items-center">
          <Button
            size="icon-lg"
            variant="secondary"
            className="rounded-full"
            onClick={handleBack}
          >
            <ArrowBigLeft />
          </Button>
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
        <div className="flex items-center gap-4">{children}</div>
      </div>
    </>
  );
};

export default SubHeader;
