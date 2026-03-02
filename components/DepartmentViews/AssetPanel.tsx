
import React from 'react';
import { Document, BranchType } from '../../types';

interface Props {
  docs: Document[];
  onUpdate: (docs: Document[]) => void;
  allDocs: Document[];
}

const AssetPanel: React.FC<Props> = ({ docs, onUpdate, allDocs }) => {
  const updateDoc = (id: string, updates: Partial<Document>) => {
    const next = allDocs.map(d => d.id === id ? { ...d, ...updates } : d);
    onUpdate(next);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 p-6 rounded-3xl shadow-xl">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-purple-500">list_alt</span>
            لیست اجناس و فورم م-۷
          </h3>
          <div className="space-y-4">
            {docs.map(doc => (
              <div key={doc.id} className="bg-gray-800/50 p-4 rounded-2xl flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 font-bold text-xs">M-7</div>
                  <div>
                    <p className="text-sm font-bold text-white">{doc.title}</p>
                    <p className="text-[10px] text-slate-500">تاریخ ارجاع: {doc.date}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!doc.isM7Processed ? (
                    <button 
                      onClick={() => updateDoc(doc.id, { isM7Processed: true, status: 'تکمیل م-۷' })}
                      className="bg-purple-600 text-white text-[10px] font-black px-4 py-2 rounded-lg hover:bg-purple-700 transition-all"
                    >
                      صدور فورم م-۷
                    </button>
                  ) : (
                    <span className="text-green-500 flex items-center gap-1 text-[10px] font-black">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      فورم صادر شد
                    </span>
                  )}
                  <button 
                    onClick={() => updateDoc(doc.id, { currentBranch: BranchType.FINANCE })}
                    className="bg-gray-700 text-slate-300 text-[10px] font-black px-4 py-2 rounded-lg hover:bg-gray-600"
                  >
                    ارسال به مالی
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl flex flex-col">
          <h3 className="font-bold text-lg mb-6">اسکن و آرشیف</h3>
          <div className="border-2 border-dashed border-gray-800 rounded-3xl flex-1 flex flex-col items-center justify-center text-center p-8 hover:border-purple-500 transition-all cursor-pointer group">
            <span className="material-symbols-outlined text-4xl text-slate-600 group-hover:text-purple-500 transition-colors mb-2">cloud_upload</span>
            <p className="text-xs font-bold text-slate-500">آپلود اسکن فورم م-۷</p>
            <p className="text-[9px] text-slate-700 mt-1">حداکثر حجم فایل ۱۰ مگابایت</p>
            <input type="file" className="hidden" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetPanel;
