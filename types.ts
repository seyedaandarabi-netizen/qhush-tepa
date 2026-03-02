
export enum BranchType {
  ADMIN = 'اداری',
  PROCUREMENT = 'تدارکات',
  ASSETS = 'محاسبه اجناس',
  TRANSPORT = 'ترانسپورت',
  FINANCE = 'مالی',
  CONTROL = 'کنترول',
  INVOICE = 'انوائس'
}

export enum DocType {
  MAKTOOB = 'مکتوب',
  PROPOSAL = 'پیشنهاد',
  INQUIRY = 'استعلام'
}

export interface Document {
  id: string;
  docNumber: string;
  type: DocType;
  title: string;
  sender: string;
  receiver: string;
  date: string;
  priority: 'عادی' | 'متوسط' | 'عاجل';
  status: string;
  currentBranch: BranchType;
  history: HistoryLog[];
  // Specific fields
  verdictNumber?: string;
  verdictDate?: string;
  estimatedPrice?: number;
  requestSource?: string;
  assignedManager?: BranchType;
  rejectionReason?: string;
  isM7Processed?: boolean;
  isS16Reported?: boolean;
  invoiceTax?: 2 | 7;
  // Contract & Finance details
  contractNumber?: string;
  companyName?: string;
  grossContractAmount?: number;
  paidAmount?: number;
  paymentStatus?: 'در انتظار' | 'پرداخت شده' | 'قسمتی پرداخت شده';
}

export interface HistoryLog {
  from: string;
  to: string;
  timestamp: string;
  note?: string;
}

export interface FleetVehicle {
  id: string;
  plateNumber: string;
  model: string;
  fuelLevel: number;
  status: 'فعال' | 'تحت ترمیم' | 'متوقف';
  logbook: LogEntry[];
}

export interface LogEntry {
  date: string;
  startKm: number;
  endKm: number;
  driver: string;
  destination: string;
}

export interface User {
  id: string;
  username: string;
  branch: BranchType;
  role: 'ADMIN' | 'MANAGER' | 'USER';
}
