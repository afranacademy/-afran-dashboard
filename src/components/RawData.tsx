import { useState } from 'react';
import { Download, Filter } from 'lucide-react';
import { submissions } from '../data/mockData';
import type { DateRange, TestFilter } from '../App';

interface RawDataProps {
  dateRange: DateRange;
  testFilter: TestFilter;
}

export function RawData({ dateRange, testFilter }: RawDataProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | '1' | '2' | '3'>('all');

  // Flatten all submissions and answers
  const rawData = submissions.flatMap((submission) =>
    submission.answers.map((answer) => ({
      date: submission.date,
      testTitle: submission.testTitle,
      userName: submission.userName,
      userPhone: submission.userPhone,
      questionNumber: answer.questionNumber,
      questionText: answer.questionText,
      answerValue: answer.answerValue,
      choiceLabel: answer.choiceLabel,
      level: submission.level,
    }))
  );

  // Apply filters
  const filteredData = rawData.filter((row) => {
    if (levelFilter !== 'all' && row.level !== parseInt(levelFilter)) {
      return false;
    }
    if (testFilter !== 'all') {
      const testIdMap: Record<string, string> = {
        'mind-chatter': 'تست ذهن وراج',
        'anxiety': 'تست اضطراب',
        'depression': 'تست افسردگی',
      };
      if (row.testTitle !== testIdMap[testFilter]) {
        return false;
      }
    }
    return true;
  });

  const handleExportCSV = () => {
    // Create CSV content
    const headers = [
      'تاریخ',
      'تست',
      'نام کاربر',
      'موبایل',
      'شماره سوال',
      'متن سوال',
      'مقدار پاسخ',
      'برچسب پاسخ',
      'سطح',
    ];
    
    const csvContent = [
      headers.join(','),
      ...filteredData.map((row) =>
        [
          row.date,
          row.testTitle,
          row.userName,
          row.userPhone,
          row.questionNumber,
          `"${row.questionText}"`,
          row.answerValue,
          row.choiceLabel,
          row.level,
        ].join(',')
      ),
    ].join('\n');

    // Create blob and download
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `afran-raw-data-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">داده‌های خام</h2>
          <p className="text-gray-600 mt-1">تمام پاسخ‌ها به صورت جدول و قابل خروجی</p>
        </div>
        
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Download className="w-5 h-5" />
          خروجی CSV
        </button>
      </div>

      {/* Additional Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-500" />
          <div className="flex items-center gap-2">
            <label className="text-gray-700 text-sm">فیلتر سطح:</label>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">همه سطوح</option>
              <option value="1">سطح ۱ (پایین)</option>
              <option value="2">سطح ۲ (متوسط)</option>
              <option value="3">سطح ۳ (بالا)</option>
            </select>
          </div>
          
          <div className="mr-auto text-gray-600 text-sm">
            تعداد ردیف‌ها: {filteredData.length}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">تاریخ</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">تست</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">نام کاربر</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">موبایل</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">شماره سؤال</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">متن سؤال</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">مقدار پاسخ</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">برچسب</th>
                <th className="text-right py-3 px-4 text-gray-700 border-b border-gray-200">سطح</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-600 text-sm">{row.date}</td>
                  <td className="py-3 px-4 text-gray-700 text-sm">{row.testTitle}</td>
                  <td className="py-3 px-4 text-gray-900 text-sm">{row.userName}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{row.userPhone}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{row.questionNumber}</td>
                  <td className="py-3 px-4 text-gray-700 text-sm max-w-xs">{row.questionText}</td>
                  <td className="py-3 px-4 text-gray-900 text-sm">{row.answerValue}</td>
                  <td className="py-3 px-4 text-gray-700 text-sm">{row.choiceLabel}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        row.level === 1
                          ? 'bg-green-50 text-green-600'
                          : row.level === 2
                          ? 'bg-orange-50 text-orange-600'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {row.level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">در این بازه زمانی داده‌ای وجود ندارد</p>
          </div>
        )}
      </div>

      {/* Export Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800">
          💡 این جدول شامل تمام پاسخ‌های خام است. با کلیک روی دکمه "خروجی CSV" می‌توانید این داده‌ها را برای تحلیل در Excel، SPSS یا R دانلود کنید.
        </p>
      </div>
    </div>
  );
}
