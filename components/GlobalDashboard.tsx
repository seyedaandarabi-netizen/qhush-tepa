
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { Document, BranchType } from '../types';

interface GlobalDashboardProps {
  documents: Document[];
}

const GlobalDashboard: React.FC<GlobalDashboardProps> = ({ documents }) => {
  const stats = [
    { label: 'مجموع اسناد ثبتی', value: documents.length, color: 'from-blue-500 to-indigo-600', icon: 'description' },
    { label: 'اسناد در حال بررسی', value: documents.filter(d => d.status.includes('جریان')).length, color: 'from-purple-500 to-pink-600', icon: 'pending' },
    { label: 'تعداد کل شعبات', value: 7, color: 'from-emerald-500 to-teal-600', icon: 'lan' },
    { label: 'پروژه‌های فعال', value: 12, color: 'from-orange-500 to-red-600', icon: 'engineering' },
  ];

  const chartData = [
    { name: 'حمل', budget: 4000, spend: 2400 },
    { name: 'ثور', budget: 3000, spend: 1398 },
    { name: 'جوزا', budget: 2000, spend: 9800 },
    { name: 'سرطان', budget: 2780, spend: 3908 },
    { name: 'اسد', budget: 1890, spend: 4800 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-black text-white mb-2">داشبورد مدیریتی</h2>
        <p className="text-slate-500">تحلیل لحظه‌ای عملکرد شعبات پروژه کانال قوش تپه</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="animate-bounce-in bg-gray-900 border border-gray-800 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-500 transition-all shadow-xl"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${stat.color}`}></div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{stat.label}</span>
              <span className="material-symbols-outlined text-purple-500 bg-purple-500/10 p-2 rounded-xl">{stat.icon}</span>
            </div>
            <span className="text-4xl font-black text-white">{stat.value}</span>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-green-500 font-bold">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
              <span>۱۲٪ افزایش نسبت به ماه قبل</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl animate-slide-in-right shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-8">مصارف بودجه به تفکیک ماه (AFN)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="spend" fill="#7f13ec" radius={[6, 6, 0, 0]} />
                <Bar dataKey="budget" fill="#374151" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl animate-scale-in shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-8">روند ترافیک اسناد</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="spend" stroke="#ec4899" fillOpacity={1} fill="url(#colorSpend)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalDashboard;
