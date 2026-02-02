import { AppHeader } from "@/app/components/app-header";
import { KpiCard } from "@/app/components/kpi-card";
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  UserPlus
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { mockInvoices, mockActivities, ActivityItem } from "@/app/data/mockData";
import { formatDistanceToNow } from "date-fns";

export function Dashboard() {
  // Calculate KPIs from mock data
  const pendingInvoices = mockInvoices.filter(inv => 
    inv.status === 'draft' || inv.status === 'processing' || inv.status === 'ocr_pending'
  ).length;

  const awaitingApproval = mockInvoices.filter(inv => 
    inv.status === 'awaiting_approval'
  ).length;

  const approvedThisMonth = mockInvoices.filter(inv => 
    inv.status === 'approved' || inv.status === 'paid'
  ).length;

  const duplicatesDetected = mockInvoices.filter(inv => 
    inv.status === 'duplicate'
  ).length;

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'invoice_submitted':
        return <FileText className="h-4 w-4" />;
      case 'invoice_approved':
        return <CheckCircle className="h-4 w-4 text-[#0AA674]" />;
      case 'invoice_paid':
        return <CheckCircle className="h-4 w-4 text-[#0AA674]" />;
      case 'duplicate_detected':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'vendor_added':
        return <UserPlus className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <AppHeader />
      
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="container mx-auto p-6 space-y-6">
          {/* Quick Actions */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Welcome back, Sarah. Here's your finance overview.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Add Vendor
              </Button>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Upload Invoice
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              title="Invoices Pending"
              value={pendingInvoices}
              icon={FileText}
              description="Processing & OCR"
            />
            <KpiCard
              title="Awaiting Approval"
              value={awaitingApproval}
              icon={Clock}
              description="Requires action"
            />
            <KpiCard
              title="Approved This Month"
              value={approvedThisMonth}
              icon={CheckCircle}
              trend={{ value: '+12% from last month', isPositive: true }}
            />
            <KpiCard
              title="Duplicates Detected"
              value={duplicatesDetected}
              icon={AlertCircle}
              description="Requires review"
            />
          </div>

          {/* Content Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Activity */}
            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Recent Activity</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="space-y-4">
                {mockActivities.map((activity) => (
                  <div key={activity.id} className="flex gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">{activity.message}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {activity.user && <span>{activity.user}</span>}
                        {activity.user && <span>•</span>}
                        <span>{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Pending Actions */}
            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Pending Actions</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-lg bg-amber-50 border border-amber-200">
                  <div>
                    <p className="text-sm font-medium text-amber-900">2 invoices awaiting approval</p>
                    <p className="text-xs text-amber-700 mt-1">Total value: $28,250.00</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-amber-300">
                    Review
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-200">
                  <div>
                    <p className="text-sm font-medium text-red-900">1 duplicate invoice detected</p>
                    <p className="text-xs text-red-700 mt-1">INV-10238 • DataCore Systems</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-red-300">
                    Resolve
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <div>
                    <p className="text-sm font-medium text-purple-900">1 invoice pending OCR</p>
                    <p className="text-xs text-purple-700 mt-1">INV-10237 • MetroNet Communications</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-purple-300">
                    Review
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
