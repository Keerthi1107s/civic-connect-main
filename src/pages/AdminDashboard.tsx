import { useState } from 'react';
import { DashboardHeader } from '@/components/DashboardHeader';
import { KPICard } from '@/components/KPICard';
import { StatusBadge } from '@/components/StatusBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { MockMap } from '@/components/MockMap';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { HazardType, HazardStatus, hazardTypeLabels, hazardTypeEmojis } from '@/data/mockData';
import { FileText, Clock, Loader2, CheckCircle2, AlertTriangle, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { user, reports, updateReportStatus } = useApp();
  const [typeFilter, setTypeFilter] = useState<HazardType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<HazardStatus | 'all'>('all');

  // Calculate KPIs
  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'pending').length;
  const inProgressReports = reports.filter(r => r.status === 'in-progress').length;
  const resolvedReports = reports.filter(r => r.status === 'resolved').length;

  // Filter reports
  const filteredReports = reports.filter(report => {
    if (typeFilter !== 'all' && report.type !== typeFilter) return false;
    if (statusFilter !== 'all' && report.status !== statusFilter) return false;
    return true;
  });

  const handleStatusChange = (reportId: string, newStatus: HazardStatus) => {
    updateReportStatus(reportId, newStatus);
    toast.success('Status updated successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage and monitor all hazard reports</p>
        </div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KPICard
            title="Total Reports"
            value={totalReports}
            icon={FileText}
            variant="default"
          />
          <KPICard
            title="Pending"
            value={pendingReports}
            icon={Clock}
            variant="warning"
          />
          <KPICard
            title="In Progress"
            value={inProgressReports}
            icon={Loader2}
            variant="primary"
          />
          <KPICard
            title="Resolved"
            value={resolvedReports}
            icon={CheckCircle2}
            variant="success"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Reports Table */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden shadow-card">
            <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <h2 className="font-semibold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary" />
                Hazard Reports
              </h2>
              <div className="flex gap-3">
                <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as HazardType | 'all')}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="all">All Types</SelectItem>
                    {Object.entries(hazardTypeLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as HazardStatus | 'all')}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Photo</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Location</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Priority</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <img
                          src={report.photo}
                          alt={report.type}
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-foreground">
                          {hazardTypeEmojis[report.type]} {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-[150px]">{report.location}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <PriorityBadge priority={report.priority} />
                      </td>
                      <td className="p-4">
                        <Select
                          value={report.status}
                          onValueChange={(v) => handleStatusChange(report.id, v as HazardStatus)}
                        >
                          <SelectTrigger className="w-[130px] h-8">
                            <StatusBadge status={report.status} />
                          </SelectTrigger>
                          <SelectContent className="bg-card">
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredReports.length === 0 && (
              <div className="p-12 text-center text-muted-foreground">
                No reports found matching your filters.
              </div>
            )}
          </div>

          {/* Zone Map */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-4 shadow-card">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Zone Overview
              </h2>
              <MockMap reports={reports} className="h-[400px]" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
