// Mock data for Fivante Finance Operations Platform

export type InvoiceStatus = 
  | 'draft' 
  | 'processing' 
  | 'ocr_pending' 
  | 'duplicate' 
  | 'awaiting_approval' 
  | 'approved' 
  | 'paid';

export type VendorStatus = 'active' | 'inactive';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  vendor: string;
  vendorId: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  invoiceDate: string;
  lineItems: LineItem[];
  pdfUrl?: string;
  isDuplicate?: boolean;
  duplicateOf?: string;
  submittedDate?: string;
  approvedDate?: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: VendorStatus;
  paymentTerms: string;
  totalInvoices: number;
  totalSpent: number;
}

export interface ApprovalWorkflowStep {
  step: number;
  approver: string;
  status: ApprovalStatus;
  date?: string;
  comment?: string;
}

export interface ApprovalItem {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  vendor: string;
  amount: number;
  submittedDate: string;
  status: ApprovalStatus;
  currentApprover: string;
  workflow: ApprovalWorkflowStep[];
  requesterComment?: string;
}

// Mock Vendors
export const mockVendors: Vendor[] = [
  {
    id: 'v1',
    name: 'Acme Cloud Services',
    email: 'billing@acmecloud.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Boulevard, San Francisco, CA 94105',
    status: 'active',
    paymentTerms: 'Net 30',
    totalInvoices: 24,
    totalSpent: 145680.00
  },
  {
    id: 'v2',
    name: 'GlobalTech Solutions',
    email: 'accounts@globaltech.com',
    phone: '+1 (555) 234-5678',
    address: '456 Innovation Drive, Austin, TX 78701',
    status: 'active',
    paymentTerms: 'Net 45',
    totalInvoices: 18,
    totalSpent: 98450.00
  },
  {
    id: 'v3',
    name: 'Premier Office Supplies',
    email: 'invoices@premieroffice.com',
    phone: '+1 (555) 345-6789',
    address: '789 Commerce Street, Chicago, IL 60601',
    status: 'active',
    paymentTerms: 'Net 15',
    totalInvoices: 52,
    totalSpent: 23890.00
  },
  {
    id: 'v4',
    name: 'MetroNet Communications',
    email: 'billing@metronet.com',
    phone: '+1 (555) 456-7890',
    address: '321 Telecom Way, New York, NY 10001',
    status: 'active',
    paymentTerms: 'Net 30',
    totalInvoices: 12,
    totalSpent: 67200.00
  },
  {
    id: 'v5',
    name: 'DataCore Systems',
    email: 'ap@datacore.com',
    phone: '+1 (555) 567-8901',
    address: '654 Server Lane, Seattle, WA 98101',
    status: 'active',
    paymentTerms: 'Net 60',
    totalInvoices: 8,
    totalSpent: 189000.00
  },
  {
    id: 'v6',
    name: 'Legacy Tech Corp',
    email: 'invoices@legacytech.com',
    phone: '+1 (555) 678-9012',
    address: '987 Old Tech Road, Boston, MA 02101',
    status: 'inactive',
    paymentTerms: 'Net 30',
    totalInvoices: 3,
    totalSpent: 12500.00
  }
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'inv1',
    invoiceNumber: 'INV-10234',
    vendor: 'Acme Cloud Services',
    vendorId: 'v1',
    amount: 12450.00,
    status: 'awaiting_approval',
    dueDate: '2026-02-28',
    invoiceDate: '2026-02-01',
    submittedDate: '2026-02-01',
    lineItems: [
      { id: 'l1', description: 'Cloud Infrastructure - Q1 2026', quantity: 1, unitPrice: 8500.00, amount: 8500.00 },
      { id: 'l2', description: 'Premium Support Package', quantity: 1, unitPrice: 2950.00, amount: 2950.00 },
      { id: 'l3', description: 'Additional Storage (500GB)', quantity: 1, unitPrice: 1000.00, amount: 1000.00 }
    ]
  },
  {
    id: 'inv2',
    invoiceNumber: 'INV-10235',
    vendor: 'GlobalTech Solutions',
    vendorId: 'v2',
    amount: 8750.00,
    status: 'approved',
    dueDate: '2026-03-15',
    invoiceDate: '2026-01-30',
    submittedDate: '2026-01-30',
    approvedDate: '2026-02-01',
    lineItems: [
      { id: 'l4', description: 'Software License Renewal', quantity: 25, unitPrice: 350.00, amount: 8750.00 }
    ]
  },
  {
    id: 'inv3',
    invoiceNumber: 'INV-10236',
    vendor: 'Premier Office Supplies',
    vendorId: 'v3',
    amount: 456.80,
    status: 'paid',
    dueDate: '2026-02-15',
    invoiceDate: '2026-02-01',
    submittedDate: '2026-02-01',
    approvedDate: '2026-02-01',
    lineItems: [
      { id: 'l5', description: 'Office Supplies - January', quantity: 1, unitPrice: 456.80, amount: 456.80 }
    ]
  },
  {
    id: 'inv4',
    invoiceNumber: 'INV-10237',
    vendor: 'MetroNet Communications',
    vendorId: 'v4',
    amount: 5600.00,
    status: 'ocr_pending',
    dueDate: '2026-03-01',
    invoiceDate: '2026-02-01',
    lineItems: [
      { id: 'l6', description: 'Monthly Service - February', quantity: 1, unitPrice: 5600.00, amount: 5600.00 }
    ]
  },
  {
    id: 'inv5',
    invoiceNumber: 'INV-10238',
    vendor: 'DataCore Systems',
    vendorId: 'v5',
    amount: 24500.00,
    status: 'duplicate',
    dueDate: '2026-04-01',
    invoiceDate: '2026-02-01',
    isDuplicate: true,
    duplicateOf: 'INV-10230',
    lineItems: [
      { id: 'l7', description: 'Database Licensing - Annual', quantity: 1, unitPrice: 24500.00, amount: 24500.00 }
    ]
  },
  {
    id: 'inv6',
    invoiceNumber: 'INV-10239',
    vendor: 'Acme Cloud Services',
    vendorId: 'v1',
    amount: 3200.00,
    status: 'processing',
    dueDate: '2026-02-20',
    invoiceDate: '2026-02-01',
    lineItems: [
      { id: 'l8', description: 'Additional API Calls - January', quantity: 1, unitPrice: 3200.00, amount: 3200.00 }
    ]
  },
  {
    id: 'inv7',
    invoiceNumber: 'INV-10240',
    vendor: 'GlobalTech Solutions',
    vendorId: 'v2',
    amount: 15800.00,
    status: 'awaiting_approval',
    dueDate: '2026-03-17',
    invoiceDate: '2026-02-02',
    submittedDate: '2026-02-02',
    lineItems: [
      { id: 'l9', description: 'Consulting Services - January', quantity: 40, unitPrice: 395.00, amount: 15800.00 }
    ]
  },
  {
    id: 'inv8',
    invoiceNumber: 'INV-10241',
    vendor: 'Premier Office Supplies',
    vendorId: 'v3',
    amount: 892.50,
    status: 'draft',
    dueDate: '2026-02-17',
    invoiceDate: '2026-02-02',
    lineItems: [
      { id: 'l10', description: 'Printer Supplies', quantity: 1, unitPrice: 892.50, amount: 892.50 }
    ]
  }
];

// Mock Approval Items
export const mockApprovals: ApprovalItem[] = [
  {
    id: 'app1',
    invoiceId: 'inv1',
    invoiceNumber: 'INV-10234',
    vendor: 'Acme Cloud Services',
    amount: 12450.00,
    submittedDate: '2026-02-01',
    status: 'pending',
    currentApprover: 'Sarah Johnson',
    workflow: [
      { step: 1, approver: 'Sarah Johnson', status: 'pending' },
      { step: 2, approver: 'Michael Chen', status: 'pending' }
    ],
    requesterComment: 'Q1 cloud infrastructure renewal - critical for operations'
  },
  {
    id: 'app2',
    invoiceId: 'inv7',
    invoiceNumber: 'INV-10240',
    vendor: 'GlobalTech Solutions',
    amount: 15800.00,
    submittedDate: '2026-02-02',
    status: 'pending',
    currentApprover: 'Sarah Johnson',
    workflow: [
      { step: 1, approver: 'Sarah Johnson', status: 'pending' },
      { step: 2, approver: 'Michael Chen', status: 'pending' }
    ],
    requesterComment: 'January consulting hours for system migration project'
  },
  {
    id: 'app3',
    invoiceId: 'inv2',
    invoiceNumber: 'INV-10235',
    vendor: 'GlobalTech Solutions',
    amount: 8750.00,
    submittedDate: '2026-01-30',
    status: 'approved',
    currentApprover: 'Michael Chen',
    workflow: [
      { 
        step: 1, 
        approver: 'Sarah Johnson', 
        status: 'approved',
        date: '2026-01-31',
        comment: 'Approved - within budget'
      },
      { 
        step: 2, 
        approver: 'Michael Chen', 
        status: 'approved',
        date: '2026-02-01',
        comment: 'Final approval granted'
      }
    ]
  }
];

// Activity feed for dashboard
export interface ActivityItem {
  id: string;
  type: 'invoice_submitted' | 'invoice_approved' | 'invoice_paid' | 'duplicate_detected' | 'vendor_added';
  message: string;
  timestamp: string;
  user?: string;
}

export const mockActivities: ActivityItem[] = [
  {
    id: 'act1',
    type: 'invoice_submitted',
    message: 'Invoice INV-10240 submitted for approval',
    timestamp: '2026-02-02T14:30:00Z',
    user: 'Emily Rodriguez'
  },
  {
    id: 'act2',
    type: 'invoice_approved',
    message: 'Invoice INV-10235 approved by Michael Chen',
    timestamp: '2026-02-01T16:45:00Z',
    user: 'Michael Chen'
  },
  {
    id: 'act3',
    type: 'invoice_paid',
    message: 'Invoice INV-10236 marked as paid',
    timestamp: '2026-02-01T11:20:00Z',
    user: 'Sarah Johnson'
  },
  {
    id: 'act4',
    type: 'duplicate_detected',
    message: 'Duplicate invoice detected: INV-10238',
    timestamp: '2026-02-01T09:15:00Z'
  },
  {
    id: 'act5',
    type: 'invoice_submitted',
    message: 'Invoice INV-10234 submitted for approval',
    timestamp: '2026-02-01T08:30:00Z',
    user: 'Emily Rodriguez'
  }
];
