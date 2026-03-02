
import React, { useState } from 'react';
import { Document, BranchType } from '../../types';

interface Props {
  docs: Document[];
  onUpdate: (docs: Document[]) => void;
  allDocs: Document[];
}

const InvoicePanel: React.FC<Props> = ({ docs, onUpdate, allDocs }) => {
  const [tax, setTax] = useState<2 | 7>(2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {docs.map(doc => (
          <div key={doc.id} className="bg-gray-900 border border-gray-800 p-8 rounded-[2rem] space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-purple-600 opacity-20 group-hover:opacity-100 transition-all"></div>
            
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-black text-white">{doc.title}</h4>
                <p className="text-slate-500 text-xs mt-1">مبلغ قرارداد: <span className="text-white font-mono">{doc.estimatedPrice?.toLocaleString()} AFN</span></p>
              </div>
              <span className="bg-purple-500/10 text-purple-400 text-[10px] font-black p-2 rounded-xl border border-purple-500/20 tracking-tighter">در مرحله انوائس</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">انتخاب نرخ مالیات</span>
                <div className="flex gap-2 mt-1">
                  {[2, 7].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTax(t as any)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all ${
                        tax === t ? 'bg-purple-600 text-white' : 'bg-gray-900 text-slate-500'
                      }`}
                    >
                      {t}٪
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase">تاییدیه ساحه</span>
                <div className="flex items-center gap-2 mt-2">
                  <div className="size-4 rounded border border-purple-500 flex items-center justify-center bg-purple-500/10">
                    <span className="material-symbols-outlined text-[10px] text-purple-500">check</span>
                  </div>
                  <span className="text-[10px] text-white font-bold">دریافت شد</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-500/5 border border-purple-500/10 p-4 rounded-2xl flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">مبلغ نهایی قابل پرداخت:</span>
              <span className="text-lg font-black text-green-400">
                {((doc.estimatedPrice || 0) * (1 - tax/100)).toLocaleString()} AFN
              </span>
            </div>

            <button className="w-full bg-white text-gray-900 font-black py-4 rounded-2xl text-sm shadow-xl hover:bg-purple-50 transition-all transform active:scale-95">تکمیل انوائس و صدور حواله</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoicePanel;
