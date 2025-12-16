import { useState } from 'react';
import { DashboardHeader } from '@/components/DashboardHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { HazardReport, hazardTypeEmojis, HazardStatus } from '@/data/mockData';
import { MapPin, Clock, Upload, CheckCircle2, Loader2, Camera, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function WorkerDashboard() {
  const { user, reports, updateReportStatus } = useApp();
  const [uploadedPhotos, setUploadedPhotos] = useState<Record<string, string>>({});

  // Filter assigned tasks (simulating worker assignment)
  const assignedTasks = reports.filter(
    r => r.assignedWorker || r.status === 'in-progress' || r.status === 'pending'
  ).slice(0, 6);

  const handleStatusUpdate = (reportId: string, newStatus: HazardStatus) => {
    updateReportStatus(reportId, newStatus);
    
    const messages: Record<HazardStatus, string> = {
      pending: 'Task marked as pending',
      'in-progress': '🔧 Task started! Good luck!',
      resolved: '🎉 Great job! Task completed successfully!',
    };
    
    toast.success(messages[newStatus]);
  };

  const handlePhotoUpload = (reportId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhotos(prev => ({ ...prev, [reportId]: reader.result as string }));
        toast.success('📸 Photo uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (reportId: string) => {
    setUploadedPhotos(prev => {
      const newPhotos = { ...prev };
      delete newPhotos[reportId];
      return newPhotos;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Assigned Tasks</h1>
          <p className="text-muted-foreground">View and update your assigned hazard reports</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-warning/10 border border-warning/20 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-warning">
              {assignedTasks.filter(t => t.status === 'pending').length}
            </p>
            <p className="text-sm text-muted-foreground">Pending</p>
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-primary">
              {assignedTasks.filter(t => t.status === 'in-progress').length}
            </p>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </div>
          <div className="bg-success/10 border border-success/20 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-success">
              {assignedTasks.filter(t => t.status === 'resolved').length}
            </p>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </div>
        </div>

        {/* Task Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {assignedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              uploadedPhoto={uploadedPhotos[task.id]}
              onStatusUpdate={handleStatusUpdate}
              onPhotoUpload={(e) => handlePhotoUpload(task.id, e)}
              onRemovePhoto={() => removePhoto(task.id)}
            />
          ))}
        </div>

        {assignedTasks.length === 0 && (
          <div className="bg-card border border-border rounded-2xl p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">All Caught Up!</h3>
            <p className="text-muted-foreground">
              You don't have any assigned tasks right now. Check back later!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

interface TaskCardProps {
  task: HazardReport;
  uploadedPhoto?: string;
  onStatusUpdate: (id: string, status: HazardStatus) => void;
  onPhotoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: () => void;
}

function TaskCard({ task, uploadedPhoto, onStatusUpdate, onPhotoUpload, onRemovePhoto }: TaskCardProps) {
  const timeAgo = formatDistanceToNow(new Date(task.createdAt), { addSuffix: true });

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition-all">
      <div className="relative h-48">
        <img
          src={task.photo}
          alt={task.type}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between">
            <span className="bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-sm font-medium">
              {hazardTypeEmojis[task.type]} {task.type.charAt(0).toUpperCase() + task.type.slice(1)}
            </span>
            <PriorityBadge priority={task.priority} />
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <p className="text-foreground">{task.description}</p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{task.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{timeAgo}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <StatusBadge status={task.status} />
          <p className="text-xs text-muted-foreground">{task.zone}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {task.status === 'pending' && (
            <Button
              onClick={() => onStatusUpdate(task.id, 'in-progress')}
              className="flex-1 gap-2"
              variant="outline"
            >
              <Loader2 className="w-4 h-4" />
              Start Task
            </Button>
          )}
          {task.status === 'in-progress' && (
            <Button
              onClick={() => onStatusUpdate(task.id, 'resolved')}
              className="flex-1 gap-2 bg-success hover:bg-success/90 text-success-foreground"
            >
              <CheckCircle2 className="w-4 h-4" />
              Mark Resolved
            </Button>
          )}
          {task.status === 'resolved' && (
            <div className="flex-1 text-center text-sm text-success font-medium flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Completed
            </div>
          )}
        </div>

        {/* Photo Upload for Resolved Tasks */}
        {(task.status === 'in-progress' || task.status === 'resolved') && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-medium text-foreground mb-2">Resolution Photo</p>
            {uploadedPhoto ? (
              <div className="relative inline-block">
                <img src={uploadedPhoto} alt="Resolution" className="h-20 rounded-lg object-cover" />
                <button
                  onClick={onRemovePhoto}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-danger text-danger-foreground rounded-full flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <label className="flex items-center gap-2 px-4 py-2 border border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                <Camera className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Upload after resolution</span>
                <input type="file" accept="image/*" onChange={onPhotoUpload} className="hidden" />
              </label>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
