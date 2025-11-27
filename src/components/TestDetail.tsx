import { ArrowRight, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getTestById, getSubmissionsByTestId, getQuestionsForTest } from '../data/mockData';
import type { DateRange } from '../App';

interface TestDetailProps {
  testId: string;
  onBack: () => void;
  onViewUser: (userId: string) => void;
  dateRange: DateRange;
}

export function TestDetail({ testId, onBack, onViewUser, dateRange }: TestDetailProps) {
  const test = getTestById(testId);
  const submissions = getSubmissionsByTestId(testId);
  const questions = getQuestionsForTest(testId);

  if (!test) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500">تست مورد نظر یافت نشد</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">
          بازگشت
        </button>
      </div>
    );
  }

  const level1Count = submissions.filter((s) => s.level === 1).length;
  const level2Count = submissions.filter((s) => s.level === 2).length;
  const level3Count = submissions.filter((s) => s.level === 3).length;

  const level1Percent = Math.round((level1Count / submissions.length) * 100);
  const level2Percent = Math.round((level2Count / submissions.length) * 100);
  const level3Percent = Math.round((level3Count / submissions.length) * 100);

  const questionChartData = questions.map((q) => ({
    question: `سوال ${q.number}`,
    میانگین: q.avgScore.toFixed(2),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowRight className="w-5 h-5" />
          بازگشت به لیست تست‌ها
        </button>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900">{test.title}</h2>
          <p className="text-gray-600 mt-2">{test.description}</p>
          
          <div className="mt-6 grid grid-cols-4 gap-6">
            <div>
              <p className="text-gray-500 text-sm">تعداد شرکت‌کنندگان</p>
              <p className="text-gray-900 mt-1">{test.totalSubmissions}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">میانگین نمره کل</p>
              <p className="text-gray-900 mt-1">{test.averageScore}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">سطح پایین</p>
              <p className="text-green-600 mt-1">{level1Percent}%</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">سطح بالا</p>
              <p className="text-red-600 mt-1">{level3Percent}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Level Breakdown */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">توزیع سطوح</h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">سطح ۱ (پایین)</span>
              <span className="text-gray-900">{level1Count} نفر ({level1Percent}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: `${level1Percent}%` }}></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">سطح ۲ (متوسط)</span>
              <span className="text-gray-900">{level2Count} نفر ({level2Percent}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-orange-500 h-3 rounded-full" style={{ width: `${level2Percent}%` }}></div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">سطح ۳ (بالا)</span>
              <span className="text-gray-900">{level3Count} نفر ({level3Percent}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-red-500 h-3 rounded-full" style={{ width: `${level3Percent}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Question Analysis */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">تحلیل سؤالات</h3>
        <p className="text-gray-600 text-sm mb-6">
          میانگین نمره هر سؤال برای شناسایی سؤالات حساس یا عمومی
        </p>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={questionChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="question" />
            <YAxis domain={[0, 4]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="میانگین" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-3 px-4 text-gray-700">شماره</th>
                <th className="text-right py-3 px-4 text-gray-700">متن سؤال</th>
                <th className="text-right py-3 px-4 text-gray-700">میانگین نمره</th>
                <th className="text-right py-3 px-4 text-gray-700">انحراف معیار</th>
                <th className="text-right py-3 px-4 text-gray-700">تعداد پاسخ</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q.number} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">{q.number}</td>
                  <td className="py-3 px-4 text-gray-700">{q.text}</td>
                  <td className="py-3 px-4 text-gray-900">{q.avgScore.toFixed(2)}</td>
                  <td className="py-3 px-4 text-gray-600">{q.stdDev.toFixed(2)}</td>
                  <td className="py-3 px-4 text-gray-600">{q.responseCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Submissions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">آخرین شرکت‌کنندگان</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-3 px-4 text-gray-700">تاریخ</th>
                <th className="text-right py-3 px-4 text-gray-700">نام</th>
                <th className="text-right py-3 px-4 text-gray-700">موبایل</th>
                <th className="text-right py-3 px-4 text-gray-700">نمره</th>
                <th className="text-right py-3 px-4 text-gray-700">سطح</th>
                <th className="text-right py-3 px-4 text-gray-700">جزئیات</th>
              </tr>
            </thead>
            <tbody>
              {submissions.slice(0, 10).map((submission) => (
                <tr key={submission.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-600">{submission.date}</td>
                  <td className="py-3 px-4 text-gray-900">{submission.userName}</td>
                  <td className="py-3 px-4 text-gray-600">{submission.userPhone}</td>
                  <td className="py-3 px-4 text-gray-900">{submission.score}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        submission.level === 1
                          ? 'bg-green-50 text-green-600'
                          : submission.level === 2
                          ? 'bg-orange-50 text-orange-600'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      سطح {submission.level}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => onViewUser(submission.userId)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="w-4 h-4" />
                      مشاهده
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {submissions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">هنوز کسی این تست را نداده است</p>
          </div>
        )}
      </div>
    </div>
  );
}
