
import React from 'react';

const TransportPanel: React.FC = () => {
  const fleet = [
    { plate: 'KBL-1234', model: 'Excavator CAT 320', status: 'فعال', fuel: '85%' },
    { plate: 'HRT-5567', model: 'Dump Truck Volvo', status: 'تحت ترمیم', fuel: '10%' },
    { plate: 'MZ-9901', model: 'Toyota Land Cruiser', status: 'فعال', fuel: '45%' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl shadow-xl">
        <h3 className="font-bold text-lg mb-6">لیست وسایط و ماشین‌آلات</h3>
        <div className="space-y-4">
          {fleet.map(v => (
            <div key={v.plate} className="bg-gray-800/50 p-4 rounded-2xl flex items-center justify-between group hover:border-purple-500/50 border border-transparent transition-all">
              <div className="flex items-center gap-4">
                <div className="size-10 bg-gray-700 rounded-xl flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{v.plate}</p>
                  <p className="text-[10px] text-slate-500">{v.model}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  v.status === 'فعال' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>{v.status}</span>
                <div className="w-20 h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500" style={{ width: v.fuel }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col">
        <h3 className="font-bold text-lg mb-6">کتابچه سیر و ثبت سفر</h3>
        <div className="space-y-4 flex-1">
           <div className="bg-gray-800 p-4 rounded-2xl space-y-3">
              <div className="flex gap-3">
                <input className="flex-1 bg-gray-900 border-none rounded-lg text-xs p-3" placeholder="کیلومتر شروع" />
                <input className="flex-1 bg-gray-900 border-none rounded-lg text-xs p-3" placeholder="کیلومتر ختم" />
              </div>
              <input className="w-full bg-gray-900 border-none rounded-lg text-xs p-3" placeholder="دریور مربوطه" />
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl text-xs transition-all">ثبت در کتابچه سیر</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TransportPanel;
