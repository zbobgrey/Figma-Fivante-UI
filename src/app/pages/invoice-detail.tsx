import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { AppHeader } from "@/app/components/app-header";
import { StatusBadge } from "@/app/components/status-badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Card } from "@/app/components/ui/card";
import { Separator } from "@/app/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/app/components/ui/alert-dialog";
import { 
  FileText, 
  ZoomIn, 
  ZoomOut, 
  Download, 
  Send, 
  CheckCircle, 
  XCircle, 
  Trash2,
  AlertTriangle,
  Plus,
  X
} from "lucide-react";
import { mockInvoices, mockVendors, LineItem } from "@/app/data/mockData";
import { format } from "date-fns";

export function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(100);

  const invoice = mockInvoices.find(inv => inv.id === id);

  if (!invoice) {
    return (
      <div className="flex flex-col h-screen">
        <AppHeader breadcrumbs={[{ label: "Invoices", href: "/invoices" }, { label: "Not Found" }]} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Invoice not found</h2>
            <Button onClick={() => navigate('/invoices')}>Back to Invoices</Button>
          </div>
        </div>
      </div>
    );
  }

  const [lineItems, setLineItems] = useState<LineItem[]>(invoice.lineItems);

  const addLineItem = () => {
    const newItem: LineItem = {
      id: `l${Date.now()}`,
      description: '',
      quantity: 1,
      unitPrice: 0,
      amount: 0
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setLineItems(lineItems.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.amount = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return item;
    }));
  };

  const totalAmount = lineItems.reduce((sum, item) => sum + item.amount, 0);

  const canSubmitForApproval = invoice.status === 'draft' || invoice.status === 'processing';
  const canApprove = invoice.status === 'awaiting_approval';
  const canDelete = invoice.status !== 'approved' && invoice.status !== 'paid';

  return (
    <div className="flex flex-col h-screen">
      <AppHeader 
        breadcrumbs={[
          { label: "Invoices", href: "/invoices" }, 
          { label: invoice.invoiceNumber }
        ]} 
      />
      
      <main className="flex-1 overflow-hidden bg-muted/30">
        <div className="h-full flex">
          {/* Left Panel - PDF Preview */}
          <div className="w-1/2 border-r border-border bg-background">
            <div className="h-full flex flex-col">
              {/* PDF Toolbar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium">Invoice Preview</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setZoom(Math.max(50, zoom - 10))}
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-medium w-16 text-center">{zoom}%</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setZoom(Math.min(200, zoom + 10))}
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Separator orientation="vertical" className="h-6" />
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>

              {/* PDF Content */}
              <div className="flex-1 overflow-auto p-8 bg-muted/50">
                <div
                  className="mx-auto bg-white shadow-lg rounded-lg overflow-hidden"
                  style={{ 
                    width: `${zoom}%`,
                    minWidth: '500px'
                  }}
                >
                  {/* Mock PDF/Invoice Document */}
                  <div className="p-12 space-y-8">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">{invoice.vendor}</h2>
                        <p className="text-sm text-gray-600 mt-2">
                          {mockVendors.find(v => v.id === invoice.vendorId)?.address}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-gray-900">INVOICE</p>
                        <p className="text-sm text-gray-600 mt-2">{invoice.invoiceNumber}</p>
                      </div>
                    </div>

                    <Separator className="border-gray-300" />

                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Bill To</p>
                        <p className="font-medium text-gray-900">Your Company Name</p>
                        <p className="text-sm text-gray-600">123 Business St</p>
                        <p className="text-sm text-gray-600">Business City, BC 12345</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Invoice Date:</span>
                          <span className="text-sm font-medium">{format(new Date(invoice.invoiceDate), 'MMM dd, yyyy')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Due Date:</span>
                          <span className="text-sm font-medium">{format(new Date(invoice.dueDate), 'MMM dd, yyyy')}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <table className="w-full">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            <th className="text-left py-3 text-sm font-semibold text-gray-700">Description</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-700">Qty</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-700">Unit Price</th>
                            <th className="text-right py-3 text-sm font-semibold text-gray-700">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {invoice.lineItems.map((item) => (
                            <tr key={item.id} className="border-b border-gray-200">
                              <td className="py-3 text-sm text-gray-900">{item.description}</td>
                              <td className="text-right py-3 text-sm text-gray-900">{item.quantity}</td>
                              <td className="text-right py-3 text-sm text-gray-900">
                                ${item.unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </td>
                              <td className="text-right py-3 text-sm text-gray-900">
                                ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <div className="flex justify-end mt-6">
                        <div className="w-64 space-y-2">
                          <div className="flex justify-between border-t-2 border-gray-300 pt-2">
                            <span className="font-bold text-gray-900">Total:</span>
                            <span className="font-bold text-gray-900">
                              ${invoice.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Invoice Data Form */}
          <div className="w-1/2 overflow-auto">
            <div className="p-6 space-y-6">
              {/* Status and Actions */}
              <div className="flex items-center justify-between">
                <StatusBadge status={invoice.status} />
                <div className="flex gap-2">
                  {canApprove && (
                    <>
                      <Button variant="outline" className="gap-2 text-red-600">
                        <XCircle className="h-4 w-4" />
                        Reject
                      </Button>
                      <Button className="gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Approve
                      </Button>
                    </>
                  )}
                  {canSubmitForApproval && (
                    <Button className="gap-2">
                      <Send className="h-4 w-4" />
                      Submit for Approval
                    </Button>
                  )}
                  {canDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="icon" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Invoice</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this invoice? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </div>

              {/* Duplicate Warning */}
              {invoice.isDuplicate && (
                <Card className="p-4 border-red-200 bg-red-50">
                  <div className="flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-red-900">Duplicate Invoice Detected</h3>
                      <p className="text-sm text-red-700 mt-1">
                        This invoice appears to be a duplicate of {invoice.duplicateOf}. 
                        Please review and resolve before proceeding.
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Basic Information */}
              <Card className="p-6 space-y-4 border border-border shadow-sm">
                <h3 className="text-lg font-semibold">Invoice Information</h3>
                
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor</Label>
                    <Select defaultValue={invoice.vendorId}>
                      <SelectTrigger id="vendor">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {mockVendors.filter(v => v.status === 'active').map(vendor => (
                          <SelectItem key={vendor.id} value={vendor.id}>
                            {vendor.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="invoiceNumber">Invoice Number</Label>
                      <Input id="invoiceNumber" defaultValue={invoice.invoiceNumber} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="amount">Total Amount</Label>
                      <Input 
                        id="amount" 
                        value={`$${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="invoiceDate">Invoice Date</Label>
                      <Input 
                        id="invoiceDate" 
                        type="date" 
                        defaultValue={invoice.invoiceDate} 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dueDate">Due Date</Label>
                      <Input 
                        id="dueDate" 
                        type="date" 
                        defaultValue={invoice.dueDate} 
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Line Items */}
              <Card className="p-6 space-y-4 border border-border shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Line Items</h3>
                  <Button variant="outline" size="sm" onClick={addLineItem} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Item
                  </Button>
                </div>

                <div className="space-y-3">
                  {lineItems.map((item, index) => (
                    <div key={item.id} className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-start justify-between">
                        <span className="text-sm font-medium text-muted-foreground">Item {index + 1}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLineItem(item.id)}
                          className="h-8 w-8 p-0 text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Input
                          value={item.description}
                          onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                          placeholder="Item description"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-2">
                          <Label>Quantity</Label>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                            min="0"
                            step="1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Unit Price</Label>
                          <Input
                            type="number"
                            value={item.unitPrice}
                            onChange={(e) => updateLineItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                            min="0"
                            step="0.01"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Amount</Label>
                          <Input
                            value={`$${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                            disabled
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-semibold">
                    ${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </Card>

              {/* Approval Timeline */}
              {(invoice.status === 'awaiting_approval' || invoice.status === 'approved') && (
                <Card className="p-6 space-y-4 border border-border shadow-sm">
                  <h3 className="text-lg font-semibold">Approval Timeline</h3>
                  
                  <div className="space-y-4">
                    {invoice.submittedDate && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="rounded-full bg-blue-100 p-2">
                            <Send className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="w-px h-full bg-border mt-2" />
                        </div>
                        <div className="pb-4">
                          <p className="text-sm font-medium">Submitted for Approval</p>
                          <p className="text-xs text-muted-foreground">{format(new Date(invoice.submittedDate), 'MMM dd, yyyy • hh:mm a')}</p>
                        </div>
                      </div>
                    )}
                    
                    {invoice.status === 'awaiting_approval' && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="rounded-full bg-amber-100 p-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Pending Approval</p>
                          <p className="text-xs text-muted-foreground">Waiting for Sarah Johnson</p>
                        </div>
                      </div>
                    )}

                    {invoice.approvedDate && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="rounded-full bg-[#E8F7F2] p-2">
                            <CheckCircle className="h-4 w-4 text-[#0AA674]" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Approved</p>
                          <p className="text-xs text-muted-foreground">{format(new Date(invoice.approvedDate), 'MMM dd, yyyy • hh:mm a')}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
