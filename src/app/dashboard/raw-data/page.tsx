'use client';

import { Suspense } from 'react';
import App from '@/App';
import { LoadingState } from '@/components/dashboard/state/LoadingState';

export default function RawDataDashboardPage() {
  return (
    <Suspense fallback={<LoadingState message="در حال بارگذاری داده‌های خام..." />}>
      <App initialPage="raw-data" />
    </Suspense>
  );
}
