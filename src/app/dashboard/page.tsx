'use client';

import { Suspense } from 'react';
import App from '@/App';
import { LoadingState } from '@/components/dashboard/state/LoadingState';

export default function DashboardPage() {
  return (
    <Suspense fallback={<LoadingState message="در حال بارگذاری داشبورد..." />}>
      <App />
    </Suspense>
  );
}
