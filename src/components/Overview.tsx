import { FileText, PieChart, TrendingUp, Users } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { OverviewResponse } from '@/types/overview';
import { KPICard } from './KPICard';

type OverviewProps = {
  data: OverviewResponse;
};

export function Overview({ data }: OverviewProps) {
  const totalTests = data.totalTests;
  const uniqueUsers = data.uniqueUsers;
  const avgTestsPerUser = data.avgTestsPerUser.toFixed(1);

  const levelCounts = data.levelDistribution.reduce(
    (acc, item) => {
      acc[item.category] = item.count;
      return acc;
    },
    { low: 0, medium: 0, high: 0 } as Record<string, number>,
  );

  const levelData = [
    { name: 'سطح ۱ (پایین)', value: levelCounts.low ?? 0, color: '#10b981' },
    { name: 'سطح ۲ (متوسط)', value: levelCounts.medium ?? 0, color: '#f59e0b' },
    { name: 'سطح ۳ (بالا)', value: levelCounts.high ?? 0, color: '#ef4444' },
  ];

  const timeSeriesData = data.testsOverTime.map((item) => ({
    date: item.day,
    submissions: item.count,
  }));

  const testDistributionData = data.testTypeDistribution.map((item) => ({
    name: item.title || item.slug,
    value: item.count,
  }));

  const highPercentage =
    totalTests > 0 ? Math.round(((levelCounts.high ?? 0) / totalTests) * 100) : 0;
  const lowPercentage =
    totalTests > 0 ? Math.round(((levelCounts.low ?? 0) / totalTests) * 100) : 0;
  const mediumPercentage =
    totalTests > 0 ? Math.round(((levelCounts.medium ?? 0) / totalTests) * 100) : 0;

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
          value={totalTests}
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
          value={`${highPercentage}% سطح بالا`}
          icon={PieChart}
          color="orange"
          subtitle={`${lowPercentage}% پایین، ${mediumPercentage}% متوسط`}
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
                <p className="text-gray-900">{levelCounts.low ?? 0} نفر</p>
                <p className="text-gray-500 text-sm">سطح پایین</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <div>
                <p className="text-gray-900">{levelCounts.medium ?? 0} نفر</p>
                <p className="text-gray-500 text-sm">سطح متوسط</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <div>
                <p className="text-gray-900">{levelCounts.high ?? 0} نفر</p>
                <p className="text-gray-500 text-sm">سطح بالا</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
