
import React, { useState } from 'react';
import { Document, BranchType, DocType } from '../types';

interface DocumentListProps {
  documents: Document[];
  setDocuments: (docs: Document[]) => void;
  onSelectDoc: (doc: Document) => void;
}

const DocumentList: React.FC<DocumentListProps> = ({ documents, setDocuments, onSelectDoc }) => {
  const [filter, setFilter] = useState('');
  const [activeTab, setActiveTab] = useState<DocType | 'ALL'>('ALL');
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null);
  const [showHistoryDoc, setShowHistoryDoc] = useState<Document | null>(null);

  const filteredDocs = documents.filter(doc => {
    const matchesTab = activeTab === 'ALL' || doc.type === activeTab;
    const searchLower = filter.toLowerCase();
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchLower) || 
      doc.docNumber.toLowerCase().includes(searchLower) || 
      doc.sender.toLowerCase().includes(searchLower) || 
      doc.receiver.toLowerCase().includes(searchLower) || 
      doc.status.toLowerCase().includes(searchLower);
    return matchesTab && matchesSearch;
  });

  const handleDelete = (id: string) => {
    setDocuments(documents.filter(d => d.id !== id));
    setShowConfirmDelete(null);
  };

  const moveDocument = (id: string, targetBranch: BranchType) => {
    setDocuments(documents.map(doc => {
      if (doc.id === id) {
        return {
          ...doc,
          currentBranch: targetBranch,
          history: [...doc.history, { 
            from: doc.currentBranch, 
            to: targetBranch, 
            timestamp: new Date().toLocaleString('fa-AF'),
            note: 'انتقال سیستمی توسط کاربر'
          }]
        };
      }
      return doc;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex bg-gray-900 p-1 rounded-xl border border-gray-800">
          {['ALL', ...Object.values(DocType)].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-purple-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'همه اسناد' : tab}
            </button>
          ))}
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="جستجوی پیشرفته (عنوان، نمبر، فرستنده، وضعیت...)" 
            className="bg-gray-900 border-gray-800 rounded-xl px-10 py-2.5 text-sm w-full md:w-96 focus:ring-purple-500 focus:border-purple-500 transition-all text-white placeholder:text-slate-600"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-500">search</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc, idx) => (
          <div 
            key={doc.id} 
            className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-purple-500 transition-all flex flex-col group shadow-xl relative animate-slide-in-right"
            style={{ 
              animationDelay: `${idx * 0.05}s`,
              animationFillMode: 'both'
            }}
          >
            {/* Card Content */}
            <div className="p-6 space-y-4 flex-1">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase text-purple-400 bg-purple-400/10 px-2 py-1 rounded-md tracking-widest">{doc.docNumber}</span>
                <div className="flex gap-2 items-center">
                  <button 
                    onClick={() => setShowHistoryDoc(doc)}
                    className="p-1.5 bg-gray-800 text-slate-400 hover:text-purple-400 rounded-lg transition-colors flex items-center justify-center group/info"
                    title="مشاهده تاریخچه"
                  >
                    <span className="material-symbols-outlined text-[20px]">info</span>
                  </button>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    doc.priority === 'عاجل' ? 'bg-red-400/10 text-red-400' : 'bg-blue-400/10 text-blue-400'
                  }`}>
                    {doc.priority}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{doc.title}</h3>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="material-symbols-outlined text-sm">person</span>
                  <span>فرستنده: <span className="text-slate-300">{doc.sender}</span></span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="material-symbols-outlined text-sm">lan</span>
                  <span>بخش فعلی: <b className="text-white">{doc.currentBranch}</b></span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="material-symbols-outlined text-sm">task_alt</span>
                  <span>وضعیت: <b className="text-purple-400">{doc.status}</b></span>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 bg-gray-950/50 border-t border-gray-800 flex items-center justify-between">
              <div className="flex gap-2">
                <button 
                  onClick={() => onSelectDoc(doc)}
                  className="p-2 bg-gray-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                  title="ویرایش"
                >
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
                <button 
                  onClick={() => setShowConfirmDelete(doc.id)}
                  className="p-2 bg-gray-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                  title="حذف"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                </button>
              </div>

              <select 
                onChange={(e) => moveDocument(doc.id, e.target.value as BranchType)}
                value=""
                className="bg-gray-800 border-none rounded-lg text-[10px] font-bold text-purple-400 px-3 py-2 cursor-pointer focus:ring-0"
              >
                <option value="" disabled>ارسال به شعبه...</option>
                {Object.values(BranchType).map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* History Modal */}
      {showHistoryDoc && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl max-w-2xl w-full animate-scale-in shadow-2xl relative my-auto">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
                  <span className="material-symbols-outlined text-3xl">history</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">سوابق جابجایی سند</h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">{showHistoryDoc.docNumber}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowHistoryDoc(null)} 
                className="p-2 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="relative pr-6">
              {/* Vertical line connector */}
              <div className="absolute right-[11px] top-2 bottom-2 w-0.5 bg-gray-800"></div>

              <div className="space-y-8">
                {showHistoryDoc.history.length > 0 ? (
                  showHistoryDoc.history.map((entry, idx) => (
                    <div key={idx} className="relative pr-8">
                      {/* Timeline dot */}
                      <div className="absolute right-[-14px] top-1.5 w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                      
                      <div className="bg-gray-800/30 border border-gray-700/30 p-5 rounded-2xl space-y-3">
                        <div className="flex flex-wrap justify-between items-start gap-4">
                          <div className="flex items-center gap-2 text-sm font-bold">
                            <span className="text-slate-500">از:</span>
                            <span className="text-white bg-gray-700 px-3 py-1 rounded-lg">{entry.from}</span>
                            <span className="material-symbols-outlined text-purple-500 text-sm">arrow_back</span>
                            <span className="text-slate-500">به:</span>
                            <span className="text-purple-400 bg-purple-400/10 px-3 py-1 rounded-lg border border-purple-400/20">{entry.to}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 bg-gray-950 px-3 py-1.5 rounded-lg border border-gray-800">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            {entry.timestamp}
                          </div>
                        </div>
                        
                        {entry.note && (
                          <div className="flex gap-2 items-start p-3 bg-gray-900/50 rounded-xl border border-gray-800/50">
                            <span className="material-symbols-outlined text-xs text-slate-600 mt-0.5">sticky_note_2</span>
                            <p className="text-xs text-slate-400 leading-relaxed italic">{entry.note}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-gray-800/20 rounded-3xl border border-dashed border-gray-800">
                    <span className="material-symbols-outlined text-5xl text-gray-700 mb-3">manage_search</span>
                    <p className="text-slate-500 text-sm">هیچ سابقه جابجایی برای این سند در سیستم ثبت نشده است.</p>
                  </div>
                )}

                {/* Current Location Highlight */}
                <div className="relative pr-8">
                  <div className="absolute right-[-14px] top-1.5 w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                  <div className="bg-green-500/5 border border-green-500/20 p-5 rounded-2xl">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-black text-green-500 uppercase tracking-widest">موقعیت فعلی</p>
                      <span className="text-[10px] font-bold text-green-500/70 bg-green-500/10 px-2 py-0.5 rounded">در جریان</span>
                    </div>
                    <p className="text-lg font-bold text-white mt-2">مدیریت {showHistoryDoc.currentBranch}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 flex justify-end">
              <button 
                onClick={() => setShowHistoryDoc(null)}
                className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl text-sm transition-all transform active:scale-95"
              >
                بستن تاریخچه
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl max-w-md w-full animate-bounce-in shadow-2xl text-center">
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
              <span className="material-symbols-outlined text-5xl font-light">warning</span>
            </div>
            <h3 className="text-2xl font-black text-white mb-4">تایید حذف سند</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              آیا از حذف این سند اطمینان دارید؟ <br/>
              این عمل غیرقابل بازگشت بوده و تمامی اطلاعات فیزیکی و دیجیتالی مرتبط با آن از دیتابیس حذف خواهد شد.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => handleDelete(showConfirmDelete)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-red-500/20 transition-all transform active:scale-95"
              >
                حذف دائمی
              </button>
              <button 
                onClick={() => setShowConfirmDelete(null)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-black py-4 rounded-2xl transition-all transform active:scale-95"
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

export default DocumentList;
