
import React from 'react';
import { BranchType } from '../types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: any) => void;
  userBranch: BranchType;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, userBranch }) => {
  const menuItems = [
    { id: 'dashboard', label: 'داشبورد مرکزی', icon: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z' },
    { id: 'documents', label: 'مدیریت اسناد', icon: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z' },
    { id: 'department', label: `مدیریت ${userBranch}`, icon: 'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm10 12h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z' },
  ];

  return (
    <aside className="w-64 bg-gray-900 border-l border-gray-800 flex flex-col h-full z-20">
      <div className="p-6 flex flex-col items-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 mb-4 animate-bounce-in">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">قوش تپه</h1>
        <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">مدیریت هوشمند پروژه</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
              activeTab === item.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-2xl shadow-purple-500/40'
                : 'text-slate-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <svg
              className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d={item.icon} />
            </svg>
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gray-800/50 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></div>
          <span className="text-xs font-bold text-slate-400">دیتابیس ابری فعال</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
