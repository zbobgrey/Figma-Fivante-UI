import { AppHeader } from "@/app/components/app-header";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Download, TrendingUp, TrendingDown, DollarSign, FileText, Clock, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";

const monthlySpendData = [
  { month: 'Aug', amount: 45600 },
  { month: 'Sep', amount: 52300 },
  { month: 'Oct', amount: 48900 },
  { month: 'Nov', amount: 61200 },
  { month: 'Dec', amount: 58700 },
  { month: 'Jan', amount: 67400 },
];

const vendorSpendData = [
  { name: 'Acme Cloud Services', value: 145680 },
  { name: 'DataCore Systems', value: 189000 },
  { name: 'GlobalTech Solutions', value: 98450 },
  { name: 'MetroNet Communications', value: 67200 },
  { name: 'Premier Office Supplies', value: 23890 },
  { name: 'Others', value: 43280 },
];

const approvalTimeData = [
  { week: 'Week 1', avgDays: 2.3 },
  { week: 'Week 2', avgDays: 1.8 },
  { week: 'Week 3', avgDays: 2.1 },
  { week: 'Week 4', avgDays: 1.6 },
  { week: 'Week 5', avgDays: 1.9 },
];

const COLORS = ['#0AA674', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#6b7280'];

export function Reports() {
  return (
    <div className="flex flex-col h-screen">
      <AppHeader breadcrumbs={[{ label: "Reports" }]} />
      
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="container mx-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Reports & Analytics</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Track spending, approvals, and vendor activity
              </p>
            </div>
            <div className="flex gap-2">
              <Select defaultValue="30days">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                  <SelectItem value="12months">Last 12 months</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Spend (MTD)</p>
                  <p className="text-3xl font-semibold tracking-tight">$67,400</p>
                  <div className="flex items-center gap-1 text-sm text-emerald-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+12.3% from last month</span>
                  </div>
                </div>
                <div className="rounded-lg bg-blue-50 p-3">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Invoices Processed</p>
                  <p className="text-3xl font-semibold tracking-tight">42</p>
                  <div className="flex items-center gap-1 text-sm text-red-600">
                    <TrendingDown className="h-4 w-4" />
                    <span>-5.2% from last month</span>
                  </div>
                </div>
                <div className="rounded-lg bg-purple-50 p-3">
                  <FileText className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Avg Approval Time</p>
                  <p className="text-3xl font-semibold tracking-tight">1.9d</p>
                  <div className="flex items-center gap-1 text-sm text-emerald-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>18% faster</span>
                  </div>
                </div>
                <div className="rounded-lg bg-amber-50 p-3">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 border border-border shadow-sm">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Approval Rate</p>
                  <p className="text-3xl font-semibold tracking-tight">94%</p>
                  <div className="flex items-center gap-1 text-sm text-[#0AA674]">
                    <TrendingUp className="h-4 w-4" />
                    <span>+2.1% from last month</span>
                  </div>
                </div>
                <div className="rounded-lg bg-[#E8F7F2] p-3">
                  <CheckCircle className="h-5 w-5 text-[#0AA674]" />
                </div>
              </div>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Monthly Spend Trend */}
            <Card className="p-6 border border-border shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Monthly Spend Trend</h3>
                <p className="text-sm text-muted-foreground">Total invoice amounts over time</p>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlySpendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                    <Bar dataKey="amount" fill="#0AA674" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Vendor Spend Distribution */}
            <Card className="p-6 border border-border shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Vendor Spend Distribution</h3>
                <p className="text-sm text-muted-foreground">Total spend by vendor</p>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={vendorSpendData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {vendorSpendData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => `$${value.toLocaleString()}`}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Average Approval Time */}
            <Card className="p-6 border border-border shadow-sm lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Average Approval Time</h3>
                <p className="text-sm text-muted-foreground">Days from submission to approval</p>
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={approvalTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="week" 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                      label={{ value: 'Days', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`${value} days`, 'Avg Time']}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="avgDays" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={{ fill: '#10b981', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Top Vendors Table */}
          <Card className="p-6 border border-border shadow-sm">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Top Vendors by Spend</h3>
              <p className="text-sm text-muted-foreground">Highest spending vendors this period</p>
            </div>
            <div className="space-y-4">
              {vendorSpendData.slice(0, 5).map((vendor, index) => (
                <div key={vendor.name} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{vendor.name}</p>
                    <div className="mt-1 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ 
                          width: `${(vendor.value / Math.max(...vendorSpendData.map(v => v.value))) * 100}%` 
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${vendor.value.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">
                      {((vendor.value / vendorSpendData.reduce((sum, v) => sum + v.value, 0)) * 100).toFixed(1)}% of total
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
