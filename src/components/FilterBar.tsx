import { Calendar, Filter } from 'lucide-react';
import type { DateRange, TestFilter } from '../App';

interface FilterBarProps {
  dateRange: DateRange;
  testFilter: TestFilter;
  onDateRangeChange: (range: DateRange) => void;
  onTestFilterChange: (filter: TestFilter) => void;
}

export function FilterBar({
  dateRange,
  testFilter,
  onDateRangeChange,
  onTestFilterChange,
}: FilterBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value as DateRange)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7days">۷ روز گذشته</option>
            <option value="30days">۳۰ روز گذشته</option>
            <option value="90days">۹۰ روز گذشته</option>
            <option value="custom">سفارشی</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={testFilter}
            onChange={(e) => onTestFilterChange(e.target.value as TestFilter)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">همه تست‌ها</option>
            <option value="mind-chatter">ذهن وراج</option>
            <option value="anxiety">اضطراب</option>
            <option value="depression">افسردگی</option>
          </select>
        </div>

        <div className="mr-auto">
          <input
            type="text"
            placeholder="جستجو با نام یا شماره موبایل..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
          />
        </div>
      </div>
    </div>
  );
}
