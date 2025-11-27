import { ArrowRight, Phone, Calendar, FileText, Eye } from 'lucide-react';
import { getUserById, getSubmissionsByUserId } from '../data/mockData';

interface UserDetailProps {
  userId: string;
  onBack: () => void;
  onViewTest: (testId: string) => void;
}

export function UserDetail({ userId, onBack, onViewTest }: UserDetailProps) {
  const user = getUserById(userId);
  const submissions = getSubmissionsByUserId(userId);

  if (!user) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500">کاربر مورد نظر یافت نشد</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">
          بازگشت
        </button>
      </div>
    );
  }

  const sortedSubmissions = [...submissions].sort((a, b) => {
    // Sort by date (newest first)
    return b.date.localeCompare(a.date);
  });

  const avgScore = submissions.length > 0
    ? (submissions.reduce((sum, s) => sum + s.score, 0) / submissions.length).toFixed(1)
    : 0;

  const level3Count = submissions.filter((s) => s.level === 3).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowRight className="w-5 h-5" />
          بازگشت به لیست کاربران
        </button>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900">{user.fullName}</h2>
          
          <div className="mt-6 grid grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Phone className="w-4 h-4" />
                شماره موبایل
              </div>
              <p className="text-gray-900 mt-1">{user.phone}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-4 h-4" />
                اولین تست
              </div>
              <p className="text-gray-900 mt-1">{user.firstTestDate}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FileText className="w-4 h-4" />
                تعداد تست‌ها
              </div>
              <p className="text-gray-900 mt-1">{user.testsCount} تست</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">میانگین نمرات</p>
              <p className="text-gray-900 mt-1">{avgScore}</p>
            </div>
          </div>

          {level3Count > 0 && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">
                ⚠️ این کاربر {level3Count} تست با سطح بالا دارد - نیاز به پیگیری
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">تاریخچه تست‌ها</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-3 px-4 text-gray-700">تاریخ</th>
                <th className="text-right py-3 px-4 text-gray-700">تست</th>
                <th className="text-right py-3 px-4 text-gray-700">نمره</th>
                <th className="text-right py-3 px-4 text-gray-700">سطح</th>
                <th className="text-right py-3 px-4 text-gray-700">جزئیات تست</th>
              </tr>
            </thead>
            <tbody>
              {sortedSubmissions.map((submission) => (
                <tr key={submission.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-600">{submission.date}</td>
                  <td className="py-3 px-4 text-gray-900">{submission.testTitle}</td>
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
                      onClick={() => onViewTest(submission.testId)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="w-4 h-4" />
                      مشاهده تست
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {submissions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">این کاربر هنوز تستی نداده است</p>
          </div>
        )}
      </div>

      {/* Detailed Answers */}
      {sortedSubmissions.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">جزئیات آخرین تست ({sortedSubmissions[0].testTitle})</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-right py-3 px-4 text-gray-700">شماره</th>
                  <th className="text-right py-3 px-4 text-gray-700">سؤال</th>
                  <th className="text-right py-3 px-4 text-gray-700">پاسخ</th>
                  <th className="text-right py-3 px-4 text-gray-700">امتیاز</th>
                </tr>
              </thead>
              <tbody>
                {sortedSubmissions[0].answers.map((answer) => (
                  <tr key={answer.questionNumber} className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-600">{answer.questionNumber}</td>
                    <td className="py-3 px-4 text-gray-700">{answer.questionText}</td>
                    <td className="py-3 px-4 text-gray-900">{answer.choiceLabel}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          answer.answerValue >= 3
                            ? 'bg-red-50 text-red-600'
                            : answer.answerValue >= 2
                            ? 'bg-orange-50 text-orange-600'
                            : 'bg-green-50 text-green-600'
                        }`}
                      >
                        {answer.answerValue}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Notes Section (Future Feature) */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">یادداشت‌های داخلی</h3>
        <textarea
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          placeholder="یادداشت‌های خصوصی برای این کاربر (مثلاً: ارجاع به مشاوره، پیگیری‌های انجام شده)"
        ></textarea>
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          ذخیره یادداشت
        </button>
      </div>
    </div>
  );
}
