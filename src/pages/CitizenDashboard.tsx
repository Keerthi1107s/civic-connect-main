import { useState } from 'react';
import { DashboardHeader } from '@/components/DashboardHeader';
import { HazardCard } from '@/components/HazardCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { HazardType, hazardTypeLabels } from '@/data/mockData';
import { Plus, Upload, MapPin, FileText, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function CitizenDashboard() {
  const { user, reports, addReport } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: '' as HazardType | '',
    description: '',
    location: 'Ward 5, Main Street Junction',
    zone: 'Zone A',
  });
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Filter reports for current user (simulated)
  const myReports = reports.filter(r => r.citizenName === user?.name || reports.slice(0, 3));

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    addReport({
      type: formData.type as HazardType,
      description: formData.description,
      location: formData.location,
      zone: formData.zone,
      photo: previewImage || 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=400&h=300&fit=crop',
      citizenName: user?.name || 'Anonymous',
      citizenPhone: '+91 98765 43210',
      priority: 'medium',
    });

    toast.success('🎉 Hazard reported successfully!', {
      description: 'Municipal officials will review your report shortly.',
    });

    setFormData({ type: '', description: '', location: 'Ward 5, Main Street Junction', zone: 'Zone A' });
    setPreviewImage(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Hello, {user?.name} 👋</h1>
            <p className="text-muted-foreground">Report hazards and track their resolution</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? 'Cancel' : 'Report Hazard'}
          </Button>
        </div>

        {/* Report Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-soft animate-slide-up">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Report a New Hazard
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="type">Hazard Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as HazardType })}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select hazard type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card">
                      {Object.entries(hazardTypeLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="h-12 pl-10"
                      placeholder="Auto-detected location"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the hazard in detail..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Photo Evidence</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                  {previewImage ? (
                    <div className="relative inline-block">
                      <img src={previewImage} alt="Preview" className="max-h-40 rounded-lg" />
                      <button
                        type="button"
                        onClick={() => setPreviewImage(null)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-danger text-danger-foreground rounded-full flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                          <Upload className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          <span className="text-primary font-medium">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                      </div>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit">Submit Report</Button>
              </div>
            </form>
          </div>
        )}

        {/* My Reports Section */}
        <div>
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            My Reports
          </h2>

          {myReports.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myReports.map((report) => (
                <HazardCard key={report.id} report={report} />
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">No Reports Yet</h3>
              <p className="text-muted-foreground mb-4">
                You haven't reported any hazards yet. Start by reporting a hazard in your area.
              </p>
              <Button onClick={() => setShowForm(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Report Your First Hazard
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
