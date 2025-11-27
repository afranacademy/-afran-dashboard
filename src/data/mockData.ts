export interface Test {
  id: string;
  title: string;
  description: string;
  totalSubmissions: number;
  averageScore: number;
  levels: {
    level1: number;
    level2: number;
    level3: number;
  };
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  firstTestDate: string;
  testsCount: number;
}

export interface TestSubmission {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  testId: string;
  testTitle: string;
  date: string;
  score: number;
  level: 1 | 2 | 3;
  answers: Answer[];
}

export interface Answer {
  questionNumber: number;
  questionText: string;
  answerValue: number;
  choiceLabel: string;
}

export interface Question {
  number: number;
  text: string;
  avgScore: number;
  stdDev: number;
  responseCount: number;
}

export const tests: Test[] = [
  {
    id: 'mind-chatter',
    title: 'تست ذهن وراج',
    description: 'ارزیابی سطح نشخوار فکری و افکار مزاحم',
    totalSubmissions: 342,
    averageScore: 54.3,
    levels: {
      level1: 25,
      level2: 45,
      level3: 30,
    },
  },
  {
    id: 'anxiety',
    title: 'تست اضطراب',
    description: 'سنجش سطح اضطراب عمومی',
    totalSubmissions: 278,
    averageScore: 48.7,
    levels: {
      level1: 35,
      level2: 40,
      level3: 25,
    },
  },
  {
    id: 'depression',
    title: 'تست افسردگی',
    description: 'غربالگری نشانه‌های افسردگی',
    totalSubmissions: 195,
    averageScore: 41.2,
    levels: {
      level1: 40,
      level2: 38,
      level3: 22,
    },
  },
];

export const users: User[] = [
  {
    id: 'u1',
    fullName: 'مریم احمدی',
    phone: '09121234567',
    firstTestDate: '1403/08/15',
    testsCount: 3,
  },
  {
    id: 'u2',
    fullName: 'علی رضایی',
    phone: '09127654321',
    firstTestDate: '1403/08/20',
    testsCount: 2,
  },
  {
    id: 'u3',
    fullName: 'سارا کریمی',
    phone: '09131112222',
    firstTestDate: '1403/09/01',
    testsCount: 1,
  },
  {
    id: 'u4',
    fullName: 'حسین محمدی',
    phone: '09191234567',
    firstTestDate: '1403/09/05',
    testsCount: 4,
  },
  {
    id: 'u5',
    fullName: 'فاطمه نوری',
    phone: '09351234567',
    firstTestDate: '1403/09/10',
    testsCount: 2,
  },
];

export const submissions: TestSubmission[] = [
  {
    id: 's1',
    userId: 'u1',
    userName: 'مریم احمدی',
    userPhone: '09121234567',
    testId: 'mind-chatter',
    testTitle: 'تست ذهن وراج',
    date: '1403/09/12',
    score: 68,
    level: 3,
    answers: generateAnswers('mind-chatter', 68),
  },
  {
    id: 's2',
    userId: 'u2',
    userName: 'علی رضایی',
    userPhone: '09127654321',
    testId: 'mind-chatter',
    testTitle: 'تست ذهن وراج',
    date: '1403/09/11',
    score: 42,
    level: 2,
    answers: generateAnswers('mind-chatter', 42),
  },
  {
    id: 's3',
    userId: 'u3',
    userName: 'سارا کریمی',
    userPhone: '09131112222',
    testId: 'anxiety',
    testTitle: 'تست اضطراب',
    date: '1403/09/10',
    score: 35,
    level: 1,
    answers: generateAnswers('anxiety', 35),
  },
  {
    id: 's4',
    userId: 'u4',
    userName: 'حسین محمدی',
    userPhone: '09191234567',
    testId: 'mind-chatter',
    testTitle: 'تست ذهن وراج',
    date: '1403/09/09',
    score: 55,
    level: 2,
    answers: generateAnswers('mind-chatter', 55),
  },
  {
    id: 's5',
    userId: 'u1',
    userName: 'مریم احمدی',
    userPhone: '09121234567',
    testId: 'anxiety',
    testTitle: 'تست اضطراب',
    date: '1403/09/08',
    score: 61,
    level: 3,
    answers: generateAnswers('anxiety', 61),
  },
];

function generateAnswers(testId: string, targetScore: number): Answer[] {
  const questions = getQuestionTextsForTest(testId);
  const answers: Answer[] = [];
  
  for (let i = 0; i < questions.length; i++) {
    const value = Math.floor((targetScore / 100) * 4) + Math.floor(Math.random() * 2);
    const clampedValue = Math.max(0, Math.min(4, value));
    
    answers.push({
      questionNumber: i + 1,
      questionText: questions[i],
      answerValue: clampedValue,
      choiceLabel: getChoiceLabel(clampedValue),
    });
  }
  
  return answers;
}

function getQuestionTextsForTest(testId: string): string[] {
  const questionSets: Record<string, string[]> = {
    'mind-chatter': [
      'نمی‌توانم جلوی افکار تکراری خود را بگیرم',
      'مدام به اتفاقات ناخوشایند گذشته فکر می‌کنم',
      'ذهنم همیشه پر از نگرانی است',
      'حتی در لحظات آرامش هم ذهنم مشغول است',
      'افکار منفی مانع تمرکز من می‌شوند',
      'نمی‌توانم ذهنم را خالی کنم',
      'شب‌ها به خاطر افکار زیاد نمی‌توانم بخوابم',
      'مدام سناریوهای بد را در ذهنم مرور می‌کنم',
      'به خاطر نشخوار فکری احساس خستگی می‌کنم',
      'نمی‌توانم از چرخه افکار منفی خارج شوم',
    ],
    anxiety: [
      'احساس نگرانی مداوم دارم',
      'دچار تپش قلب بدون دلیل می‌شوم',
      'در موقعیت‌های اجتماعی احساس ناراحتی می‌کنم',
      'به آینده با ترس فکر می‌کنم',
      'احساس تنش عضلانی دارم',
      'به راحتی عصبانی یا تحریک می‌شوم',
      'خواب من مختل شده است',
      'احساس خطر یا فاجعه قریب‌الوقوع دارم',
    ],
    depression: [
      'احساس غمگینی مداوم دارم',
      'به فعالیت‌هایی که قبلاً لذت می‌بردم علاقه ندارم',
      'انرژی کمی دارم و همیشه خسته‌ام',
      'اشتهای من تغییر کرده است',
      'احساس بی‌ارزشی می‌کنم',
      'تمرکز کردن برایم سخت است',
      'افکار مرگ یا خودکشی دارم',
      'از خواب صبحگاهی رنج می‌برم',
    ],
  };
  
  return questionSets[testId] || [];
}

function getChoiceLabel(value: number): string {
  const labels = ['هرگز', 'گاهی', 'اغلب', 'بیشتر اوقات', 'همیشه'];
  return labels[value] || 'نامشخص';
}

export function getTestById(id: string): Test | undefined {
  return tests.find((t) => t.id === id);
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getSubmissionsByTestId(testId: string): TestSubmission[] {
  return submissions.filter((s) => s.testId === testId);
}

export function getSubmissionsByUserId(userId: string): TestSubmission[] {
  return submissions.filter((s) => s.userId === userId);
}

export function getQuestionsForTest(testId: string): Question[] {
  const testSubmissions = getSubmissionsByTestId(testId);
  const questionTexts = testSubmissions[0]?.answers.map((a) => a.questionText) || [];
  
  return questionTexts.map((text, index) => {
    const allAnswers = testSubmissions.flatMap((s) =>
      s.answers.filter((a) => a.questionNumber === index + 1).map((a) => a.answerValue)
    );
    
    const avg = allAnswers.reduce((sum, val) => sum + val, 0) / allAnswers.length;
    const variance = allAnswers.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / allAnswers.length;
    const stdDev = Math.sqrt(variance);
    
    return {
      number: index + 1,
      text,
      avgScore: avg,
      stdDev,
      responseCount: allAnswers.length,
    };
  });
}

// Time series data for charts
export function getTimeSeriesData(dateRange: string) {
  const days = dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : 90;
  const data = [];
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    data.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      submissions: Math.floor(Math.random() * 20) + 5,
    });
  }
  
  return data;
}

export function getTestDistribution() {
  return tests.map((test) => ({
    name: test.title,
    value: test.totalSubmissions,
  }));
}