
import React, { useState } from 'react';
import { Document, BranchType } from '../../types';

interface Props {
  docs: Document[];
  onUpdate: (docs: Document[]) => void;
  allDocs: Document[];
}

const FinancePanel: React.FC<Props> = ({ docs, onUpdate, allDocs }) => {
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState(0);

  const updateDoc = (id: string, updates: Partial<Document>) => {
    const next = allDocs.map(d => d.id === id ? { ...d, ...updates } : d);
    onUpdate(next);
  };

  const handlePayment = () => {
    if (!activeDocId) return;
    const doc = allDocs.find(d => d.id === activeDocId);
    if (!doc) return;

    const newPaidAmount = (doc.paidAmount || 0) + payAmount;
    const total = doc.grossContractAmount || 0;
    const status = newPaidAmount >= total ? 'پرداخت شده' : 'قسمتی پرداخت شده';

    updateDoc(activeDocId, {
      paidAmount: newPaidAmount,
      paymentStatus: status as any,
      status: `پرداخت مالی: ${status}`
    });
    setActiveDocId(null);
    setPayAmount(0);
  };

  const contractDocs = allDocs.filter(d => d.contractNumber || d.estimatedPrice);

  // Financial calculations
  const totalContractedValue = allDocs.reduce((acc, d) => acc + (d.grossContractAmount || 0), 0);
  const totalPaidValue = allDocs.reduce((acc, d) => acc + (d.paidAmount || 0), 0);
  const totalOutstanding = totalContractedValue - totalPaidValue;

  return (
    <div className="space-y-8">
      {/* Financial Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500 opacity-50"></div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">مجموع پرداخت شده</span>
            <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-500">
              <span className="material-symbols-outlined">payments</span>
            </div>
          </div>
          <h4 className="text-3xl font-black text-white mb-2">{totalPaidValue.toLocaleString()} <small className="text-xs text-slate-500">AFN</small></h4>
          <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden mt-4">
            <div 
              className="h-full bg-emerald-500 transition-all duration-1000" 
              style={{ width: `${(totalPaidValue / (totalContractedValue || 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-red-500 opacity-50"></div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">مجموع باقی‌مانده</span>
            <div className="p-2 bg-red-500/10 rounded-xl text-red-500">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
          </div>
          <h4 className="text-3xl font-black text-white mb-2">{totalOutstanding.toLocaleString()} <small className="text-xs text-slate-500">AFN</small></h4>
          <p className="text-[10px] text-slate-500 mt-4 font-bold flex items-center gap-1">
             <span className="material-symbols-outlined text-xs">info</span>
             تعهدات مالی جاری پروژه
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-2 h-full bg-purple-500 opacity-50"></div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">تعداد قراردادها</span>
            <div className="p-2 bg-purple-500/10 rounded-xl text-purple-500">
              <span className="material-symbols-outlined">description</span>
            </div>
          </div>
          <h4 className="text-3xl font-black text-white mb-2">{allDocs.filter(d => d.contractNumber).length} <small className="text-xs text-slate-500">مورد</small></h4>
          <p className="text-[10px] text-slate-500 mt-4 font-bold">قراردادهای ثبت شده در دیتابیس</p>
        </div>
      </div>

      {/* Detailed Payment Tracking Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-gray-800 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-white">ردیابی تادیات و مانده حساب اسناد</h3>
            <p className="text-xs text-slate-500 mt-1">مدیریت تفصیلی مبالغ پرداختی بر اساس هر سند و قرارداد مرتبط</p>
          </div>
          <div className="bg-gray-800 px-4 py-2 rounded-xl border border-gray-700">
            <span className="text-[10px] font-bold text-slate-400">فیلتر اسناد: <b className="text-purple-400">مالی</b></span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-950/50">
                <th className="py-6 px-8 text-[10px] font-black text-slate-500 uppercase tracking-widest">اطلاعات سند و قرارداد</th>
                <th className="py-6 px-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">مبلغ کل قرارداد</th>
                <th className="py-6 px-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">وضعیت پرداخت</th>
                <th className="py-6 px-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">مانده حساب</th>
                <th className="py-6 px-8 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {contractDocs.map(doc => {
                const total = doc.grossContractAmount || doc.estimatedPrice || 0;
                const paid = doc.paidAmount || 0;
                const balance = total - paid;
                const progress = Math.min((paid / (total || 1)) * 100, 100);

                return (
                  <tr key={doc.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 px-8">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">{doc.title}</span>
                        <div className="flex gap-2 items-center mt-1">
                          <span className="text-[10px] font-mono text-slate-500 bg-gray-800 px-2 py-0.5 rounded">{doc.docNumber}</span>
                          {doc.contractNumber && (
                            <span className="text-[10px] font-bold text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded bg-purple-500/5">
                              {doc.contractNumber}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-white font-mono">{total.toLocaleString()}</span>
                        <span className="text-[9px] text-slate-500 font-bold">AFN</span>
                      </div>
                    </td>
                    <td className="py-6 px-4 min-w-[200px]">
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className={paid >= total ? 'text-emerald-500' : 'text-slate-400'}>
                            {paid >= total ? 'تکمیل شده' : `${progress.toFixed(0)}% پرداخت شده`}
                          </span>
                          <span className="text-slate-500 font-mono">{paid.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-700 ${paid >= total ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-purple-600'}`}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex flex-col">
                        <span className={`text-sm font-black font-mono ${balance > 0 ? 'text-red-400' : 'text-emerald-500'}`}>
                          {balance.toLocaleString()}
                        </span>
                        <span className="text-[9px] text-slate-500 font-bold">باقیمانده</span>
                      </div>
                    </td>
                    <td className="py-6 px-8 text-left">
                      <button 
                        onClick={() => { setActiveDocId(doc.id); setPayAmount(balance); }}
                        className="p-3 bg-gray-800 hover:bg-emerald-600 text-slate-400 hover:text-white rounded-2xl transition-all group/btn flex items-center gap-2 text-xs font-black ml-auto"
                        title="ثبت تادیه جدید"
                        disabled={balance <= 0}
                      >
                        <span className="material-symbols-outlined text-sm">add_card</span>
                        ثبت تادیه
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {contractDocs.length === 0 && (
            <div className="py-20 flex flex-col items-center text-slate-600">
              <span className="material-symbols-outlined text-6xl mb-4">account_balance_wallet</span>
              <p className="text-sm font-bold">هیچ قرارداد یا سندی با مبلغ مشخص جهت رهگیری مالی یافت نشد.</p>
            </div>
          )}
        </div>
      </div>

      {/* Payment Entry Modal */}
      {activeDocId && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 p-10 rounded-[2.5rem] max-w-md w-full animate-bounce-in shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] rounded-full -mr-16 -mt-16"></div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-500">
                <span className="material-symbols-outlined text-3xl">currency_exchange</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white">صدور حواله تادیه</h3>
                <p className="text-xs text-slate-500 mt-1">مبلغ پرداختی را جهت کسر از مانده حساب وارد کنید</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800 space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2 mr-1">مبلغ حواله (AFN)</label>
                  <input 
                    type="number"
                    className="w-full bg-gray-800 border-gray-700 rounded-2xl px-5 py-4 text-xl text-emerald-400 font-black focus:ring-2 focus:ring-emerald-500 transition-all font-mono placeholder:text-slate-700"
                    value={payAmount}
                    onChange={e => setPayAmount(Number(e.target.value))}
                    autoFocus
                  />
                </div>
                <div className="pt-4 border-t border-gray-800 flex justify-between items-center text-[10px] font-bold">
                   <span className="text-slate-500 tracking-widest uppercase">نوع تراکنش:</span>
                   <span className="text-white bg-gray-800 px-3 py-1 rounded-lg">حواله بانکی / نقدی</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <button 
                onClick={handlePayment}
                className="flex-[2] bg-emerald-600 hover:bg-emerald-500 text-white font-black py-5 rounded-3xl shadow-xl shadow-emerald-500/20 transition-all transform active:scale-95 shimmer"
              >
                تایید و ثبت تادیه
              </button>
              <button 
                onClick={() => setActiveDocId(null)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-black py-5 rounded-3xl transition-all"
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

export default FinancePanel;
