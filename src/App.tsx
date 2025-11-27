"use client";

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { FilterBar } from './components/FilterBar';
import { Overview } from './components/Overview';
import { Tests } from './components/Tests';
import { TestDetail } from './components/TestDetail';
import { Users } from './components/Users';
import { UserDetail } from './components/UserDetail';
import { RawData } from './components/RawData';

export type DateRange = '7days' | '30days' | '90days' | 'custom';
export type TestFilter = 'all' | 'mind-chatter' | 'anxiety' | 'depression';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('overview');
  const [selectedTestId, setSelectedTestId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  
  // Shared filters
  const [dateRange, setDateRange] = useState<DateRange>('30days');
  const [testFilter, setTestFilter] = useState<TestFilter>('all');

  const renderPage = () => {
    if (currentPage === 'overview') {
      return <Overview dateRange={dateRange} testFilter={testFilter} />;
    }
    if (currentPage === 'tests') {
      return <Tests onSelectTest={(id) => {
        setSelectedTestId(id);
        setCurrentPage('test-detail');
      }} dateRange={dateRange} />;
    }
    if (currentPage === 'test-detail' && selectedTestId) {
      return <TestDetail 
        testId={selectedTestId} 
        onBack={() => setCurrentPage('tests')}
        onViewUser={(userId) => {
          setSelectedUserId(userId);
          setCurrentPage('user-detail');
        }}
        dateRange={dateRange}
      />;
    }
    if (currentPage === 'users') {
      return <Users onSelectUser={(id) => {
        setSelectedUserId(id);
        setCurrentPage('user-detail');
      }} dateRange={dateRange} />;
    }
    if (currentPage === 'user-detail' && selectedUserId) {
      return <UserDetail 
        userId={selectedUserId} 
        onBack={() => setCurrentPage('users')}
        onViewTest={(testId) => {
          setSelectedTestId(testId);
          setCurrentPage('test-detail');
        }}
      />;
    }
    if (currentPage === 'raw-data') {
      return <RawData dateRange={dateRange} testFilter={testFilter} />;
    }
    return <Overview dateRange={dateRange} testFilter={testFilter} />;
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
