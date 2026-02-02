import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AppSidebar } from "@/app/components/app-sidebar";
import { Dashboard } from "@/app/pages/dashboard";
import { Invoices } from "@/app/pages/invoices";
import { InvoiceDetail } from "@/app/pages/invoice-detail";
import { Vendors } from "@/app/pages/vendors";
import { Approvals } from "@/app/pages/approvals";
import { Reports } from "@/app/pages/reports";
import { Settings } from "@/app/pages/settings";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/invoices/:id" element={<InvoiceDetail />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
