
import React, { useState } from 'react';
import { BranchType, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [branch, setBranch] = useState<BranchType>(BranchType.ADMIN);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(),
      username: username || 'کاربر مهمان',
      branch,
      role: 'MANAGER'
    });
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-950 p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full"></div>

      <div className="bg-gray-900 border border-gray-800 p-10 rounded-[2.5rem] w-full max-w-md animate-scale-in shadow-2xl relative z-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-purple-500/30 mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-white">ورود به سامانه قوش تپه</h2>
          <p className="text-slate-500 text-sm mt-2">پنل مدیریت یکپارچه مالی و اداری</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-1">نام کاربری</label>
            <input 
              type="text" 
              className="w-full bg-gray-800 border-gray-700 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-purple-500 transition-all text-white placeholder:text-slate-600"
              placeholder="نام خود را وارد کنید"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-1">انتخاب بخش / شعبه</label>
            <select 
              className="w-full bg-gray-800 border-gray-700 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-purple-500 transition-all text-white"
              value={branch}
              onChange={e => setBranch(e.target.value as BranchType)}
            >
              {Object.values(BranchType).map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-2xl text-white font-black text-lg shadow-xl shadow-purple-500/20 hover:opacity-90 transition-all mt-4 transform active:scale-95 shimmer"
          >
            ورود امن به پنل
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">© ۲۰۲۴ شرکت انکشاف ملی - افغانستان</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
