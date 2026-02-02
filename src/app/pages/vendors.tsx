import { useState } from "react";
import { AppHeader } from "@/app/components/app-header";
import { StatusBadge } from "@/app/components/status-badge";
import { Button } from "@/app/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import { Input } from "@/app/components/ui/input";
import { Plus, Mail, Phone, MapPin, DollarSign, FileText } from "lucide-react";
import { mockVendors } from "@/app/data/mockData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

export function Vendors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);

  const filteredVendors = mockVendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const vendor = selectedVendor ? mockVendors.find(v => v.id === selectedVendor) : null;

  return (
    <div className="flex flex-col h-screen">
      <AppHeader breadcrumbs={[{ label: "Vendors" }]} />
      
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="container mx-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Vendors</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Manage your vendor relationships
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Vendor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Add New Vendor</DialogTitle>
                  <DialogDescription>
                    Enter the vendor details below
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="vendorName">Vendor Name</Label>
                    <Input id="vendorName" placeholder="Enter vendor name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="vendor@example.com" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" placeholder="Street address" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="paymentTerms">Payment Terms</Label>
                    <Select>
                      <SelectTrigger id="paymentTerms">
                        <SelectValue placeholder="Select payment terms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="net15">Net 15</SelectItem>
                        <SelectItem value="net30">Net 30</SelectItem>
                        <SelectItem value="net45">Net 45</SelectItem>
                        <SelectItem value="net60">Net 60</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Add Vendor</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search */}
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <Input
                placeholder="Search vendors by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
            </div>
          </div>

          {/* Table */}
          <div className="rounded-lg border border-border bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Payment Terms</TableHead>
                  <TableHead>Total Invoices</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                      No vendors found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredVendors.map((vendor) => (
                    <TableRow key={vendor.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{vendor.name}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{vendor.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{vendor.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{vendor.paymentTerms}</TableCell>
                      <TableCell>{vendor.totalInvoices}</TableCell>
                      <TableCell>
                        ${vendor.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={vendor.status} />
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedVendor(vendor.id)}
                            >
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[600px]">
                            {vendor && (
                              <>
                                <DialogHeader>
                                  <DialogTitle>{vendor.name}</DialogTitle>
                                  <DialogDescription>
                                    Vendor details and information
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-6 py-4">
                                  {/* Contact Information */}
                                  <div className="space-y-3">
                                    <h3 className="text-sm font-semibold">Contact Information</h3>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex items-start gap-3">
                                        <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">Email</p>
                                          <p>{vendor.email}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-start gap-3">
                                        <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">Phone</p>
                                          <p>{vendor.phone}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-start gap-3">
                                        <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">Address</p>
                                          <p>{vendor.address}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Payment Information */}
                                  <div className="space-y-3">
                                    <h3 className="text-sm font-semibold">Payment Information</h3>
                                    <div className="grid grid-cols-3 gap-4">
                                      <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Payment Terms</p>
                                        <p className="text-sm font-medium">{vendor.paymentTerms}</p>
                                      </div>
                                      <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Status</p>
                                        <StatusBadge status={vendor.status} />
                                      </div>
                                    </div>
                                  </div>

                                  {/* Invoice Statistics */}
                                  <div className="space-y-3">
                                    <h3 className="text-sm font-semibold">Invoice Statistics</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                                        <div className="flex items-center gap-3">
                                          <div className="rounded-full bg-background p-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                          </div>
                                          <div>
                                            <p className="text-xs text-muted-foreground">Total Invoices</p>
                                            <p className="text-xl font-semibold">{vendor.totalInvoices}</p>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                                        <div className="flex items-center gap-3">
                                          <div className="rounded-full bg-background p-2">
                                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                                          </div>
                                          <div>
                                            <p className="text-xs text-muted-foreground">Total Spent</p>
                                            <p className="text-lg font-semibold">
                                              ${vendor.totalSpent.toLocaleString('en-US')}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex justify-end gap-2">
                                  <Button variant="outline">Edit Vendor</Button>
                                  {vendor.status === 'active' ? (
                                    <Button variant="outline" className="text-red-600">Deactivate</Button>
                                  ) : (
                                    <Button>Activate</Button>
                                  )}
                                </div>
                              </>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} 
              {' '}• {mockVendors.filter(v => v.status === 'active').length} active
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
