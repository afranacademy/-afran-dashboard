import { LayoutDashboard, FileText, Users, Database } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
    { id: 'tests', label: 'تست‌ها', icon: FileText },
    { id: 'users', label: 'کاربران', icon: Users },
    { id: 'raw-data', label: 'داده‌های خام', icon: Database },
  ];

  return (
    <div className="w-64 bg-white border-l border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-blue-600">داشبورد AFRAN</h1>
        <p className="text-gray-500 text-sm mt-1">پنل مدیریت تست‌ها</p>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id || 
              (item.id === 'tests' && currentPage === 'test-detail') ||
              (item.id === 'users' && currentPage === 'user-detail');
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-600 text-sm">نسخه 1.0.0</p>
          <p className="text-gray-500 text-xs mt-1">آخرین بروزرسانی: آذر ۱۴۰۳</p>
        </div>
      </div>
    </div>
  );
}
