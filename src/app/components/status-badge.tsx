import { Badge } from "@/app/components/ui/badge";
import { InvoiceStatus, VendorStatus, ApprovalStatus } from "@/app/data/mockData";

interface StatusBadgeProps {
  status: InvoiceStatus | VendorStatus | ApprovalStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'draft':
        return { label: 'Draft', className: 'bg-gray-100 text-gray-700 border-gray-200' };
      case 'processing':
        return { label: 'Processing', className: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'ocr_pending':
        return { label: 'OCR Pending', className: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'duplicate':
        return { label: 'Duplicate', className: 'bg-red-50 text-red-700 border-red-200' };
      case 'awaiting_approval':
        return { label: 'Awaiting Approval', className: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'approved':
        return { label: 'Approved', className: 'bg-[#E8F7F2] text-[#0AA674] border-[#0AA674]/30' };
      case 'paid':
        return { label: 'Paid', className: 'bg-[#E8F7F2] text-[#0AA674] border-[#0AA674]/30' };
      case 'active':
        return { label: 'Active', className: 'bg-[#E8F7F2] text-[#0AA674] border-[#0AA674]/30' };
      case 'inactive':
        return { label: 'Inactive', className: 'bg-gray-100 text-gray-600 border-gray-200' };
      case 'pending':
        return { label: 'Pending', className: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'rejected':
        return { label: 'Rejected', className: 'bg-red-50 text-red-700 border-red-200' };
      default:
        return { label: status, className: 'bg-gray-100 text-gray-700 border-gray-200' };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge variant="outline" className={`${config.className} border`}>
      {config.label}
    </Badge>
  );
}
