import { AppHeader } from "@/app/components/app-header";
import { StatusBadge } from "@/app/components/status-badge";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Separator } from "@/app/components/ui/separator";
import { Textarea } from "@/app/components/ui/textarea";
import { CheckCircle, XCircle, Clock, User } from "lucide-react";
import { mockApprovals } from "@/app/data/mockData";
import { format } from "date-fns";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";

export function Approvals() {
  const [selectedApproval, setSelectedApproval] = useState<string | null>(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const pendingApprovals = mockApprovals.filter(a => a.status === 'pending');
  const completedApprovals = mockApprovals.filter(a => a.status !== 'pending');

  const approval = selectedApproval ? mockApprovals.find(a => a.id === selectedApproval) : null;

  return (
    <div className="flex flex-col h-screen">
      <AppHeader breadcrumbs={[{ label: "Approvals" }]} />
      
      <main className="flex-1 overflow-auto bg-muted/30">
        <div className="container mx-auto p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-semibold">Approvals</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Review and approve pending invoices
            </p>
          </div>

          {/* Pending Approvals */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Pending Your Approval</h2>
              <span className="text-sm text-muted-foreground">
                {pendingApprovals.length} item{pendingApprovals.length !== 1 ? 's' : ''}
              </span>
            </div>

            {pendingApprovals.length === 0 ? (
              <Card className="p-12 text-center border border-border shadow-sm">
                <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                <p className="text-sm text-muted-foreground">
                  You have no pending approvals at this time.
                </p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {pendingApprovals.map((approval) => (
                  <Card key={approval.id} className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-semibold">{approval.invoiceNumber}</h3>
                            <StatusBadge status={approval.status} />
                          </div>
                          <p className="text-sm text-muted-foreground">{approval.vendor}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-semibold">
                            ${approval.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>

                      {approval.requesterComment && (
                        <div className="p-3 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground mb-1">Comment from requester:</p>
                          <p className="text-sm">{approval.requesterComment}</p>
                        </div>
                      )}

                      <Separator />

                      {/* Approval Workflow */}
                      <div className="space-y-3">
                        <p className="text-sm font-medium">Approval Workflow</p>
                        <div className="space-y-2">
                          {approval.workflow.map((step) => (
                            <div key={step.step} className="flex items-center gap-3">
                              <div className={`
                                flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium
                                ${step.status === 'approved' 
                                  ? 'bg-[#E8F7F2] text-[#0AA674]' 
                                  : step.status === 'pending'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-red-100 text-red-700'
                                }
                              `}>
                                {step.status === 'approved' ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : step.status === 'pending' ? (
                                  <Clock className="h-4 w-4" />
                                ) : (
                                  <XCircle className="h-4 w-4" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <User className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm font-medium">{step.approver}</span>
                                  {step.status === 'pending' && approval.currentApprover === step.approver && (
                                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                                      Current approver
                                    </span>
                                  )}
                                </div>
                                {step.date && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {format(new Date(step.date), 'MMM dd, yyyy • hh:mm a')}
                                  </p>
                                )}
                                {step.comment && (
                                  <p className="text-xs text-muted-foreground mt-1 italic">"{step.comment}"</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          Submitted {format(new Date(approval.submittedDate), 'MMM dd, yyyy')}
                        </p>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="gap-2"
                            onClick={() => setSelectedApproval(approval.id)}
                          >
                            View Invoice
                          </Button>
                          <Button 
                            variant="outline" 
                            className="gap-2 text-red-600"
                            onClick={() => {
                              setSelectedApproval(approval.id);
                              setShowRejectDialog(true);
                            }}
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </Button>
                          <Button className="gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Completed Approvals */}
          {completedApprovals.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Recent Activity</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>

              <div className="space-y-3">
                {completedApprovals.map((approval) => (
                  <Card key={approval.id} className="p-4 border border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`
                          rounded-full p-2
                          ${approval.status === 'approved' ? 'bg-[#E8F7F2]' : 'bg-red-100'}
                        `}>
                          {approval.status === 'approved' ? (
                            <CheckCircle className="h-5 w-5 text-[#0AA674]" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{approval.invoiceNumber}</p>
                            <span className="text-sm text-muted-foreground">•</span>
                            <p className="text-sm text-muted-foreground">{approval.vendor}</p>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            ${approval.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <StatusBadge status={approval.status} />
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(new Date(approval.submittedDate), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Invoice</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this invoice
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Rejection Reason</Label>
              <Textarea
                id="reason"
                placeholder="Explain why this invoice is being rejected..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                setShowRejectDialog(false);
                setRejectReason("");
              }}
            >
              Reject Invoice
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
