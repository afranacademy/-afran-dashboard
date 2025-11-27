import { KPICard } from './KPICard';
import { FileText, Users, TrendingUp, PieChart } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { tests, submissions, users, getTimeSeriesData, getTestDistribution } from '../data/mockData';
import type { DateRange, TestFilter } from '../App';

interface OverviewProps {
  dateRange: DateRange;
  testFilter: TestFilter;
}

export function Overview({ dateRange, testFilter }: OverviewProps) {
  const totalSubmissions = submissions.length;
  const uniqueUsers = users.length;
  const avgTestsPerUser = (totalSubmissions / uniqueUsers).toFixed(1);
  
  // Calculate level distribution
  const levelCounts = { level1: 0, level2: 0, level3: 0 };
  submissions.forEach((s) => {
    if (s.level === 1) levelCounts.level1++;
    if (s.level === 2) levelCounts.level2++;
    if (s.level === 3) levelCounts.level3++;
  });
  
  const timeSeriesData = getTimeSeriesData(dateRange);
  const testDistributionData = getTestDistribution();
  
  const levelData = [
    { name: 'سطح ۱ (پایین)', value: levelCounts.level1, color: '#10b981' },
    { name: 'سطح ۲ (متوسط)', value: levelCounts.level2, color: '#f59e0b' },
    { name: 'سطح ۳ (بالا)', value: levelCounts.level3, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">نمای کلی</h2>
        <p className="text-gray-600 mt-1">آمار و داده‌های کلی تست‌های AFRAN</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="تعداد کل تست‌های انجام شده"
          value={totalSubmissions}
          icon={FileText}
          color="blue"
          trend={{ value: '+12% نسبت به ماه قبل', isPositive: true }}
        />
        <KPICard
          title="کاربران یکتا"
          value={uniqueUsers}
          icon={Users}
          color="green"
          trend={{ value: '+8% نسبت به ماه قبل', isPositive: true }}
        />
        <KPICard
          title="میانگین تست به ازای کاربر"
          value={avgTestsPerUser}
          icon={TrendingUp}
          color="purple"
        />
        <KPICard
          title="توزیع سطوح"
          value={`${Math.round((levelCounts.level3 / totalSubmissions) * 100)}% سطح بالا`}
          icon={PieChart}
          color="orange"
          subtitle={`${Math.round((levelCounts.level1 / totalSubmissions) * 100)}% پایین، ${Math.round((levelCounts.level2 / totalSubmissions) * 100)}% متوسط`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Series Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">روند تست‌ها در طول زمان</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="submissions" stroke="#3b82f6" name="تعداد تست" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Test Distribution Bar Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">توزیع بر اساس نوع تست</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={testDistributionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8b5cf6" name="تعداد" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Level Distribution Pie Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">توزیع سطوح (همه تست‌ها)</h3>
        <div className="flex items-center gap-8">
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={levelData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {levelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <div>
                <p className="text-gray-900">{levelCounts.level1} نفر</p>
                <p className="text-gray-500 text-sm">سطح پایین</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <div>
                <p className="text-gray-900">{levelCounts.level2} نفر</p>
                <p className="text-gray-500 text-sm">سطح متوسط</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <div>
                <p className="text-gray-900">{levelCounts.level3} نفر</p>
                <p className="text-gray-500 text-sm">سطح بالا</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
