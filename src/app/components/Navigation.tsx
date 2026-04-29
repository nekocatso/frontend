import { Link, useLocation } from 'react-router';
import { Activity, LayoutDashboard, ScanSearch, User, Users, Shield } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/dashboard', label: '工作站首页', icon: LayoutDashboard },
    { path: '/analysis', label: 'AI智能阅片', icon: ScanSearch },
    { path: '/mdt', label: 'MDT会诊中心', icon: Users },
    { path: '/profile', label: '个人中心', icon: User },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <Activity className="w-8 h-8" style={{ color: '#074799' }} />
              <div className="flex flex-col leading-tight">
                <span className="text-xl tracking-wide" style={{ color: '#074799' }}>影领腹地</span>
                <span className="text-xs text-gray-500">数字化协同工作站</span>
              </div>
            </Link>
            
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      isActive(item.path)
                        ? 'text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                    style={isActive(item.path) ? { backgroundColor: '#074799' } : {}}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 右侧安全信息 */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-xs text-green-700">院内私有网络加密中</span>
            </div>
            <div className="text-sm">
              <span className="text-gray-500">当前登录：</span>
              <span className="ml-1" style={{ color: '#074799' }}>陈医生 - 泌尿外科</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}