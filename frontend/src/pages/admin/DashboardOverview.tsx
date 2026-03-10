import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import api from '@/services/api/api.service';
import { DashboardStats } from '@/types';

const DashboardOverview: React.FC = () => {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const res = await api.get('/admin/stats');
      return res.data;
    }
  });

  const statCards = [
    { label: 'Daily Revenue', value: `$${stats?.dailyRevenue || 0}`, icon: DollarSign, trend: '+12.5%', isUp: true },
    { label: 'Active Queue', value: stats?.activeQueue || 0, icon: Users, trend: '4 waiting', isUp: true },
    { label: 'Completed Today', value: stats?.completedToday || 0, icon: CheckCircle2, trend: '+2 from yesterday', isUp: true },
    { label: 'Occupancy Rate', value: `${stats?.occupancyRate || 0}%`, icon: Clock, trend: '-3%', isUp: false },
  ];

  if (isLoading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome back, here's what's happening today.</p>
        </div>
        <button className="bg-[#1E3A5F] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2a5285] transition-colors">
          Download Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-slate-50 rounded-lg">
                <stat.icon className="size-6 text-[#1E3A5F]" />
              </div>
              <div className={cn(
                "flex items-center text-xs font-medium px-2 py-1 rounded-full",
                stat.isUp ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
              )}>
                {stat.isUp ? <ArrowUpRight className="size-3 mr-1" /> : <ArrowDownRight className="size-3 mr-1" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {/* Placeholder for activity list */}
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">John Doe</p>
                    <p className="text-xs text-slate-500">The Crown Cut • 10:30 AM</p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                  In Progress
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-6">Barber Performance</h3>
          <div className="space-y-6">
             {/* Barber stats list */}
             {['Alex M.', 'Sarah K.', 'Mike R.'].map((barber) => (
               <div key={barber} className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="font-medium text-slate-700">{barber}</span>
                   <span className="text-slate-500">85%</span>
                 </div>
                 <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-[#1E3A5F] rounded-full" style={{ width: '85%' }}></div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;