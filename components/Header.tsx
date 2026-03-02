
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="h-20 bg-gray-950/50 backdrop-blur-md border-b border-gray-800 px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-gray-900 rounded-xl px-4 py-2 border border-gray-800 w-80 group focus-within:border-purple-500 transition-all">
          <svg className="w-5 h-5 text-slate-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="جستجو در تمام شعبات..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full text-slate-200 placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold text-white">{user.username}</span>
          <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{user.branch}</span>
        </div>
        <div className="relative group">
          <img 
            src={`https://picsum.photos/seed/${user.id}/40/40`} 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-gray-800 group-hover:border-purple-500 transition-all cursor-pointer"
          />
          <div className="absolute top-12 left-0 w-32 bg-gray-900 border border-gray-800 rounded-xl p-2 opacity-0 group-hover:opacity-100 transition-all shadow-2xl pointer-events-none group-hover:pointer-events-auto">
            <button 
              onClick={onLogout}
              className="w-full text-right text-xs font-bold text-red-400 hover:bg-red-400/10 p-2 rounded-lg transition-colors"
            >
              خروج از سیستم
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
