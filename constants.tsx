
import { BranchType, DocType, Document } from './types';

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: '1',
    docNumber: 'MAK-1402-001',
    type: DocType.MAKTOOB,
    title: 'استملاک زمین بخش چهارم',
    sender: 'وزارت زراعت',
    receiver: 'مدیریت اداری',
    date: '۱۴۰۳-۰۱-۱۵',
    priority: 'عاجل',
    status: 'تایید شده',
    currentBranch: BranchType.ADMIN,
    history: [{ from: 'وزارت', to: 'اداری', timestamp: '۱۴۰۳-۰۱-۱۵ ۱۲:۳۰' }]
  },
  {
    id: '2',
    docNumber: 'PROP-1402-042',
    type: DocType.PROPOSAL,
    title: 'خریداری سمنت هشت ثور',
    sender: 'بخش انجنیری',
    receiver: 'تدارکات',
    date: '۱۴۰۳-۰۲-۱۰',
    priority: 'متوسط',
    status: 'در جریان کوتیشن',
    currentBranch: BranchType.PROCUREMENT,
    verdictNumber: 'V-556',
    verdictDate: '۱۴۰۳-۰۲-۱۲',
    estimatedPrice: 2500000,
    requestSource: 'سایت حیرتان',
    assignedManager: BranchType.PROCUREMENT,
    history: []
  }
];

export const BRANCHES = Object.values(BranchType);
