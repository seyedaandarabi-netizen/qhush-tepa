
import React from 'react';
import { BranchType, Document } from '../types';
import ProcurementPanel from './DepartmentViews/ProcurementPanel';
import AssetPanel from './DepartmentViews/AssetPanel';
import TransportPanel from './DepartmentViews/TransportPanel';
import FinancePanel from './DepartmentViews/FinancePanel';
import ControlPanel from './DepartmentViews/ControlPanel';
import InvoicePanel from './DepartmentViews/InvoicePanel';

interface DepartmentViewProps {
  branch: BranchType;
  documents: Document[];
  updateDocuments: (docs: Document[]) => void;
}

const DepartmentView: React.FC<DepartmentViewProps> = ({ branch, documents, updateDocuments }) => {
  const branchDocuments = documents.filter(d => d.currentBranch === branch);

  const renderContent = () => {
    switch (branch) {
      case BranchType.PROCUREMENT:
        return <ProcurementPanel docs={branchDocuments} onUpdate={updateDocuments} allDocs={documents} />;
      case BranchType.ASSETS:
        return <AssetPanel docs={branchDocuments} onUpdate={updateDocuments} allDocs={documents} />;
      case BranchType.TRANSPORT:
        return <TransportPanel />;
      case BranchType.FINANCE:
        return <FinancePanel docs={branchDocuments} onUpdate={updateDocuments} allDocs={documents} />;
      case BranchType.CONTROL:
        return <ControlPanel docs={branchDocuments} onUpdate={updateDocuments} allDocs={documents} />;
      case BranchType.INVOICE:
        return <InvoicePanel docs={branchDocuments} onUpdate={updateDocuments} allDocs={documents} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center p-20 text-slate-500">
            <span className="material-symbols-outlined text-6xl mb-4">settings_suggest</span>
            <p className="text-xl font-bold">بخش مدیریت {branch}</p>
            <p className="text-sm">در حال حاضر ابزار اختصاصی برای این بخش فعال نشده است.</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6 animate-scale-in">
      <div className="flex items-center justify-between border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-2xl font-black text-white">پنل اختصاصی {branch}</h2>
          <p className="text-slate-500 text-sm">ابزارها و وظایف مربوط به بخش {branch}</p>
        </div>
        <div className="flex items-center gap-3 bg-purple-500/10 px-4 py-2 rounded-xl border border-purple-500/20">
          <span className="material-symbols-outlined text-purple-500">assignment_turned_in</span>
          <span className="text-xs font-bold text-white">{branchDocuments.length} سند در جریان</span>
        </div>
      </div>
      
      {renderContent()}
    </div>
  );
};

export default DepartmentView;
