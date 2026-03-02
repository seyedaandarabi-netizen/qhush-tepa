
import React, { useState } from 'react';
import { Document, DocType, BranchType } from '../types';

interface DocumentFormProps {
  doc: Document | null;
  onSave: (doc: Document) => void;
  onCancel: () => void;
}

const DocumentForm: React.FC<DocumentFormProps> = ({ doc, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Document>>(doc || {
    id: Math.random().toString(36).substr(2, 9),
    type: DocType.MAKTOOB,
    priority: 'عادی',
    status: 'ثبت جدید',
    currentBranch: BranchType.ADMIN,
    history: [],
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Document);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-2xl max-w-4xl mx-auto overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
      
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-purple-500/20 rounded-2xl text-purple-400">
          <span className="material-symbols-outlined text-3xl">post_add</span>
        </div>
        <div>
          <h2 className="text-2xl font-black text-white">{doc ? 'ویرایش سند' : 'ثبت سند جدید'}</h2>
          <p className="text-slate-500 text-sm">اطلاعات را با دقت وارد نمایید</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">نمبر سند</label>
          <input 
            required
            className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 focus:border-purple-500 transition-all"
            value={formData.docNumber}
            onChange={e => setFormData({...formData, docNumber: e.target.value})}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">نوع سند</label>
          <select 
            className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value as DocType})}
          >
            {Object.values(DocType).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="col-span-full space-y-1">
          <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">موضوع / عنوان</label>
          <input 
            required
            className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">مرسل (فرستنده)</label>
          <input 
            required
            className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
            value={formData.sender}
            onChange={e => setFormData({...formData, sender: e.target.value})}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">مرسل علیه (گیرنده)</label>
          <input 
            required
            className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
            value={formData.receiver}
            onChange={e => setFormData({...formData, receiver: e.target.value})}
          />
        </div>

        {formData.type === DocType.PROPOSAL && (
          <>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">قیمت تخمینی (AFN)</label>
              <input 
                type="number"
                className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
                value={formData.estimatedPrice}
                onChange={e => setFormData({...formData, estimatedPrice: Number(e.target.value)})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-widest">مرجع درخواست‌کننده</label>
              <input 
                className="w-full bg-gray-800 border-gray-700 rounded-xl px-4 py-3 text-sm focus:ring-purple-500 transition-all"
                value={formData.requestSource}
                onChange={e => setFormData({...formData, requestSource: e.target.value})}
              />
            </div>
          </>
        )}

        <div className="col-span-full flex justify-end gap-4 mt-8">
          <button 
            type="button" 
            onClick={onCancel}
            className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all"
          >
            انصراف
          </button>
          <button 
            type="submit"
            className="px-12 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 transition-all shimmer"
          >
            ذخیره و ثبت
          </button>
        </div>
      </form>
    </div>
  );
};

export default DocumentForm;
