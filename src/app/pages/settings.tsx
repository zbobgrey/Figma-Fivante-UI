import { AppHeader } from "@/app/components/app-header";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Separator } from "@/app/components/ui/separator";
import { Switch } from "@/app/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Plus, Trash2, Settings2, Users, Workflow, Plug } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";

export function Settings() {
  return (
    <div className="flex flex-col h-screen">
      <AppHeader breadcrumbs={[{ label: "Settings" }]} />
      
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="container mx-auto p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-semibold">Settings</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your organization settings and preferences
            </p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="organization" className="space-y-6">
            <TabsList className="bg-muted">
              <TabsTrigger value="organization" className="gap-2">
                <Settings2 className="h-4 w-4" />
                Organization
              </TabsTrigger>
              <TabsTrigger value="users" className="gap-2">
                <Users className="h-4 w-4" />
                Users & Roles
              </TabsTrigger>
              <TabsTrigger value="workflows" className="gap-2">
                <Workflow className="h-4 w-4" />
                Approval Workflows
              </TabsTrigger>
              <TabsTrigger value="integrations" className="gap-2">
                <Plug className="h-4 w-4" />
                Integrations
              </TabsTrigger>
            </TabsList>

            {/* Organization Settings */}
            <TabsContent value="organization" className="space-y-6">
              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Company Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input id="companyName" defaultValue="Acme Corporation" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="taxId">Tax ID</Label>
                      <Input id="taxId" defaultValue="12-3456789" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Business St, Business City, BC 12345" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Contact Email</Label>
                      <Input id="email" type="email" defaultValue="finance@acme.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact Phone</Label>
                      <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <Button>Save Changes</Button>
                </div>
              </Card>

              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Invoice Processing</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Automatic OCR Processing</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically extract data from uploaded invoices
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Duplicate Detection</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically detect and flag duplicate invoices
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Send email notifications for approvals and updates
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Users & Roles */}
            <TabsContent value="users" className="space-y-6">
              <Card className="p-6 border border-border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Team Members</h3>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Invite User
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Sarah Johnson</TableCell>
                      <TableCell>sarah.johnson@company.com</TableCell>
                      <TableCell>
                        <Badge variant="outline">Admin</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                          Active
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Michael Chen</TableCell>
                      <TableCell>michael.chen@company.com</TableCell>
                      <TableCell>
                        <Badge variant="outline">Approver</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                          Active
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Emily Rodriguez</TableCell>
                      <TableCell>emily.rodriguez@company.com</TableCell>
                      <TableCell>
                        <Badge variant="outline">AP Specialist</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                          Active
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Card>

              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Role Permissions</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">Admin</h4>
                        <p className="text-sm text-muted-foreground">Full access to all features</p>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">All Permissions</Badge>
                    </div>
                  </div>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">Approver</h4>
                        <p className="text-sm text-muted-foreground">Can approve invoices within limits</p>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">View Invoices</Badge>
                      <Badge variant="secondary">Approve Invoices</Badge>
                      <Badge variant="secondary">Reject Invoices</Badge>
                    </div>
                  </div>
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">AP Specialist</h4>
                        <p className="text-sm text-muted-foreground">Can manage invoices and vendors</p>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Upload Invoices</Badge>
                      <Badge variant="secondary">Edit Invoices</Badge>
                      <Badge variant="secondary">Manage Vendors</Badge>
                      <Badge variant="secondary">Submit for Approval</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Approval Workflows */}
            <TabsContent value="workflows" className="space-y-6">
              <Card className="p-6 border border-border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Approval Workflows</h3>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Workflow
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Configure automatic approval routing based on invoice amount and vendor
                </p>

                <div className="space-y-4">
                  <div className="p-4 border-2 border-primary rounded-lg bg-primary/5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">Standard Approval</h4>
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                            Active
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Default workflow for most invoices</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mt-4">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-medium w-24">Condition:</span>
                        <span className="text-muted-foreground">Amount ≤ $10,000</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-medium w-24">Approvers:</span>
                        <div className="flex gap-2">
                          <Badge variant="secondary">Sarah Johnson</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">High Value Approval</h4>
                          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                            Active
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">For high-value invoices requiring multiple approvers</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm" className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mt-4">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-medium w-24">Condition:</span>
                        <span className="text-muted-foreground">Amount &gt; $10,000</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-medium w-24">Approvers:</span>
                        <div className="flex gap-2">
                          <Badge variant="secondary">Sarah Johnson</Badge>
                          <span className="text-muted-foreground">→</span>
                          <Badge variant="secondary">Michael Chen</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Workflow Builder</h3>
                <div className="p-8 border-2 border-dashed border-border rounded-lg text-center">
                  <Workflow className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h4 className="font-medium mb-2">Create Your First Workflow</h4>
                  <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
                    Set up conditional approval routing based on invoice amounts, vendors, or custom rules
                  </p>
                  <Button>Get Started</Button>
                </div>
              </Card>
            </TabsContent>

            {/* Integrations */}
            <TabsContent value="integrations" className="space-y-6">
              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Connected Integrations</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="font-bold text-primary">QBO</span>
                      </div>
                      <div>
                        <h4 className="font-medium">QuickBooks Online</h4>
                        <p className="text-sm text-muted-foreground">Sync invoices and vendors</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-[#E8F7F2] text-[#0AA674] border-[#0AA674]/30">
                        Connected
                      </Badge>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-border shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Available Integrations</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <span className="font-bold text-muted-foreground">XE</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Xero</h4>
                        <p className="text-sm text-muted-foreground">Accounting software</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <span className="font-bold text-muted-foreground">NF</span>
                      </div>
                      <div>
                        <h4 className="font-medium">NetSuite</h4>
                        <p className="text-sm text-muted-foreground">ERP system</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <span className="font-bold text-muted-foreground">SL</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Slack</h4>
                        <p className="text-sm text-muted-foreground">Team communication</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <span className="font-bold text-muted-foreground">ZP</span>
                      </div>
                      <div>
                        <h4 className="font-medium">Zapier</h4>
                        <p className="text-sm text-muted-foreground">Automation platform</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
