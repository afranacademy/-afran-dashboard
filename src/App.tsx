"use client";

import { useEffect, useState } from 'react';
import type { OverviewResponse } from '@/types/overview';
import { TestsDashboard } from '@/components/dashboard/tests/TestsDashboard';
import { UsersDashboard } from '@/components/dashboard/users/UsersDashboard';
import { RawDataView } from '@/components/dashboard/raw/RawDataView';
import { Sidebar } from './components/Sidebar';
import { FilterBar } from './components/FilterBar';
import { Overview } from './components/Overview';

export type DateRange = '7days' | '30days' | '90days' | 'custom';
export type TestFilter = 'all' | 'mind-chatter' | 'anxiety' | 'depression';

export default function App({ initialPage = 'overview' }: { initialPage?: string }) {
  const [currentPage, setCurrentPage] = useState<string>(initialPage);
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Shared filters
  const [dateRange, setDateRange] = useState<DateRange>('30days');
  const [testFilter, setTestFilter] = useState<TestFilter>('all');

  useEffect(() => {
    async function loadOverview() {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch('/api/admin/tests/overview');

        if (!res.ok) {
          throw new Error(`Failed to load overview: ${res.status}`);
        }

        const json = (await res.json()) as OverviewResponse;
        setOverview(json);
      } catch (err) {
        console.error('[App] Failed to load overview', err);
        setError('خطا در دریافت داده‌های نمای کلی');
      } finally {
        setIsLoading(false);
      }
    }

    loadOverview();
  }, []);

  const overviewContent = (() => {
    if (isLoading) {
      return (
        <div className="p-4 text-sm text-muted-foreground">
          در حال بارگذاری داده‌های تست‌ها...
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-4 text-sm text-red-500">
          {error}
        </div>
      );
    }

    if (overview) {
      return <Overview data={overview} />;
    }

    return (
      <div className="p-4 text-sm text-muted-foreground">
        هنوز داده‌ای برای نمایش وجود ندارد.
      </div>
    );
  })();

  const renderPage = () => {
    if (currentPage === 'overview') {
      return overviewContent;
    }
    if (currentPage === 'tests') {
      return <TestsDashboard />;
    }
    if (currentPage === 'users') {
      return <UsersDashboard />;
    }
    if (currentPage === 'raw-data') {
      return <RawDataView />;
    }
    return overviewContent;
  };

  return (
    <div className="flex h-screen bg-gray-50" dir="rtl">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <FilterBar 
          dateRange={dateRange}
          testFilter={testFilter}
          onDateRangeChange={setDateRange}
          onTestFilterChange={setTestFilter}
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
