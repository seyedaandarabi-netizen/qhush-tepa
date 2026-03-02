
import React, { useState } from 'react';
import { Document, BranchType } from '../../types';

interface SubPanelProps {
  docs: Document[];
  onUpdate: (docs: Document[]) => void;
  allDocs: Document[];
}

const ProcurementPanel: React.FC<SubPanelProps> = ({ docs, onUpdate, allDocs }) => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [contractData, setContractData] = useState({
    contractNumber: '',
    companyName: '',
    grossContractAmount: 0
  });

  const updateDoc = (id: string, updates: Partial<Document>) => {
    const next = allDocs.map(d => d.id === id ? { ...d, ...updates } : d);
    onUpdate(next);
  };

  const handleOpenContractForm = (doc: Document) => {
    setSelectedDocId(doc.id);
    setContractData({
      contractNumber: doc.contractNumber || '',
      companyName: doc.companyName || '',
      grossContractAmount: doc.grossContractAmount || doc.estimatedPrice || 0
    });
  };

  const saveContractDetails = () => {
    if (!selectedDocId) return;
    updateDoc(selectedDocId, {
      ...contractData,
      status: 'ثبت قرارداد و کوتیشن'
    });
    setSelectedDocId(null);
  };

  const sendToControl = (doc: Document) => {
    if (!doc.contractNumber || !doc.companyName || !doc.grossContractAmount) {
      alert('لطفاً ابتدا جزئیات قرارداد (نمبر قرارداد، شرکت و مبلغ) را ثبت نمایید.');
      return;
    }
    updateDoc(doc.id, { 
      status: 'قرارداد شده', 
      currentBranch: BranchType.CONTROL,
      history: [...doc.history, { 
        from: BranchType.PROCUREMENT, 
        to: BranchType.CONTROL, 
        timestamp: new Date().toLocaleString('fa-AF'),
        note: 'تکمیل اسناد قرارداد و ارسال جهت کنترول'
      }]
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-white">
          <span className="material-symbols-outlined text-purple-500">contract</span>
          پروسیجر تدارکاتی (کوتیشن و قرارداد)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="text-[10px] uppercase font-black text-slate-500 tracking-widest border-b border-gray-800">
                <th className="pb-4 px-4">نمبر سند</th>
                <th className="pb-4 px-4">نمبر قرارداد</th>
                <th className="pb-4 px-4">طرف قرارداد</th>
                <th className="pb-4 px-4">مبلغ قرارداد</th>
                <th className="pb-4 px-4">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {docs.map(doc => (
                <tr key={doc.id} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-xs text-white">{doc.docNumber}</td>
                  <td className="py-4 px-4 text-xs font-mono text-slate-400">{doc.contractNumber || 'ثبت نشده'}</td>
                  <td className="py-4 px-4 text-xs text-slate-400">{doc.companyName || '---'}</td>
                  <td className="py-4 px-4 text-xs font-mono text-purple-400">
                    {doc.grossContractAmount ? `${doc.grossContractAmount.toLocaleString()} AFN` : '---'}
                  </td>
                  <td className="py-4 px-4 flex gap-2">
                    <button 
                      onClick={() => handleOpenContractForm(doc)}
                      className="text-[10px] font-bold bg-gray-800 hover:bg-gray-700 text-slate-300 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">edit_document</span>
                      ثبت جزئیات قرارداد
                    </button>
                    <button 
                      onClick={() => sendToControl(doc)} 
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all ${
                        doc.contractNumber ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/20' : 'bg-gray-800 text-slate-600 cursor-not-allowed'
                      }`}
                    >
                      ارسال به کنترول
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {docs.length === 0 && <p className="text-center py-10 text-slate-600 text-sm">هیچ سندی در بخش تدارکات موجود نیست</p>}
        </div>
      </div>

      {/* Contract Details Modal */}
      {selectedDocId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl max-w-md w-full animate-scale-in shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">ثبت معلومات قرارداد</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">نمبر قرارداد</label>
                <input 
                  className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:ring-purple-500 transition-all"
                  value={contractData.contractNumber}
                  onChange={e => setContractData({...contractData, contractNumber: e.target.value})}
                  placeholder="مثلاً: QT/1402/CON-001"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">نام شرکت / طرف عقد</label>
                <input 
                  className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:ring-purple-500 transition-all"
                  value={contractData.companyName}
                  onChange={e => setContractData({...contractData, companyName: e.target.value})}
                  placeholder="نام شرکت پیمانکار"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">مبلغ ناخالص قرارداد (AFN)</label>
                <input 
                  type="number"
                  className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:ring-purple-500 transition-all"
                  value={contractData.grossContractAmount}
                  onChange={e => setContractData({...contractData, grossContractAmount: Number(e.target.value)})}
                />
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button 
                onClick={saveContractDetails}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-500/20"
              >
                ذخیره تغییرات
              </button>
              <button 
                onClick={() => setSelectedDocId(null)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-xl"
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

export default ProcurementPanel;
