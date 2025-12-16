import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, User, Briefcase, HardHat, ArrowLeft } from 'lucide-react';
import { UserRole } from '@/data/mockData';
import { cn } from '@/lib/utils';

const roles: { value: UserRole; label: string; icon: typeof User; description: string }[] = [
  { value: 'citizen', label: 'Citizen', icon: User, description: 'Report hazards in your area' },
  { value: 'admin', label: 'Municipal Admin', icon: Briefcase, description: 'Manage and assign reports' },
  { value: 'worker', label: 'Field Worker', icon: HardHat, description: 'Resolve assigned tasks' },
];

export default function Login() {
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('citizen');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    login(name, selectedRole);

    const routes: Record<UserRole, string> = {
      citizen: '/citizen',
      admin: '/admin',
      worker: '/worker',
    };
    navigate(routes[selectedRole]);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Welcome to SafeCity</h1>
              <p className="text-muted-foreground">Sign in to your dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-3">
              <Label>Select Your Role</Label>
              <div className="grid gap-3">
                {roles.map((role) => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setSelectedRole(role.value)}
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                      selectedRole === role.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50 bg-card'
                    )}
                  >
                    <div
                      className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center',
                        selectedRole === role.value
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      )}
                    >
                      <role.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{role.label}</p>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                    <div
                      className={cn(
                        'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                        selectedRole === role.value
                          ? 'border-primary bg-primary'
                          : 'border-border'
                      )}
                    >
                      {selectedRole === role.value && (
                        <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full h-12" disabled={!name.trim()}>
              Enter Dashboard
            </Button>
          </form>
        </div>
      </div>

      {/* Right Panel - Decorative */}
      <div className="hidden lg:flex flex-1 gradient-hero items-center justify-center p-12">
        <div className="text-center text-primary-foreground max-w-md">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm mb-6">
              <Shield className="w-12 h-12" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Building Safer Cities Together</h2>
          <p className="text-primary-foreground/80">
            Join thousands of citizens and officials working together to identify and resolve community hazards quickly and efficiently.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <div className="text-center">
              <p className="text-3xl font-bold">12K+</p>
              <p className="text-sm text-primary-foreground/70">Reports Filed</p>
            </div>
            <div className="w-px bg-primary-foreground/20" />
            <div className="text-center">
              <p className="text-3xl font-bold">89%</p>
              <p className="text-sm text-primary-foreground/70">Resolved</p>
            </div>
            <div className="w-px bg-primary-foreground/20" />
            <div className="text-center">
              <p className="text-3xl font-bold">4.8</p>
              <p className="text-sm text-primary-foreground/70">User Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
