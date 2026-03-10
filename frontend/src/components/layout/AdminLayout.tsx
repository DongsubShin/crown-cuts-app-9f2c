import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UsersRound, 
  Contact2, 
  TrendingUp, 
  Settings,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const AdminLayout: React.FC = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Live Queue', href: '/admin/queue', icon: UsersRound },
    { name: 'Client CRM', href: '/admin/clients', icon: Contact2 },
    { name: 'Performance', href: '/admin/performance', icon: TrendingUp },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6">
          <Link to="/admin" className="text-[#1E3A5F] font-bold text-xl tracking-tight">
            Crown Cuts
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-8 overflow-y-auto">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">
              Management
            </p>
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      isActive 
                        ? "bg-slate-200 text-[#1E3A5F]" 
                        : "text-slate-600 hover:bg-slate-200"
                    )}
                  >
                    <Icon className="size-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 w-full hover:bg-slate-200 rounded-md transition-colors">
            <LogOut className="size-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto bg-slate-50/50">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;