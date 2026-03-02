
import React, { useState } from 'react';
import { Document, BranchType } from '../../types';

interface Props {
  docs: Document[];
  onUpdate: (docs: Document[]) => void;
  allDocs: Document[];
}

const ControlPanel: React.FC<Props> = ({ docs, onUpdate, allDocs }) => {
  const [rejectingDoc, setRejectingDoc] = useState<string | null>(null);
  const [reason, setReason] = useState('');

  const handleAction = (id: string, approve: boolean) => {
    const next = allDocs.map(d => {
      if (d.id === id) {
        return approve 
          ? { ...d, status: 'کنترول شده', currentBranch: BranchType.ASSETS }
          : { ...d, status: 'مسترد شده', rejectionReason: reason, currentBranch: BranchType.PROCUREMENT };
      }
      return d;
    });
    onUpdate(next);
    setRejectingDoc(null);
  };

  const reasons = [
    "اشتباه در خانه پری کوتیشن",
    "اشتباه در جدول مقایسوی",
    "تاریخ جواز منقضی شده است",
    "تائید ساحه مشکل دارد",
    "مشکل در پیشنهاد"
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {docs.map(doc => (
          <div key={doc.id} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl space-y-4">
            <h4 className="font-bold text-white">{doc.title}</h4>
            <div className="text-xs text-slate-500 space-y-2">
              <p>نمبر سند: <span className="text-white font-mono">{doc.docNumber}</span></p>
              <p>مرحله فعلی: <span className="text-purple-400">کنترول اسناد</span></p>
            </div>
            
            <div className="pt-4 flex gap-2">
              <button 
                onClick={() => handleAction(doc.id, true)}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition-colors"
              >
                تایید نهایی
              </button>
              <button 
                onClick={() => setRejectingDoc(doc.id)}
                className="flex-1 bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white font-bold py-2 rounded-xl text-xs border border-red-600 transition-colors"
              >
                مسترد
              </button>
            </div>
          </div>
        ))}
      </div>

      {rejectingDoc && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">دلیل استرداد اسناد</h3>
            <div className="space-y-3 mb-8">
              {reasons.map(r => (
                <button 
                  key={r}
                  onClick={() => setReason(r)}
                  className={`w-full text-right p-3 rounded-xl border transition-all text-xs font-bold ${
                    reason === r ? 'border-purple-600 bg-purple-600/10 text-purple-400' : 'border-gray-800 hover:border-gray-600 text-slate-400'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => handleAction(rejectingDoc, false)}
                className="flex-1 bg-red-600 text-white font-bold py-3 rounded-xl"
              >
                تایید استرداد
              </button>
              <button 
                onClick={() => setRejectingDoc(null)}
                className="flex-1 bg-gray-800 text-white font-bold py-3 rounded-xl"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
