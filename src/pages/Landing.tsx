import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle, MapPin, CheckCircle2, Users, Clock, Eye, ArrowRight, Droplets, Trash2, Construction, Building2 } from 'lucide-react';

const steps = [
  {
    icon: AlertTriangle,
    title: 'Spot a Hazard',
    description: 'Citizens identify potential risks in their community',
  },
  {
    icon: MapPin,
    title: 'Report Location',
    description: 'Share exact location with photo evidence',
  },
  {
    icon: Users,
    title: 'Admin Reviews',
    description: 'Municipal team prioritizes and assigns workers',
  },
  {
    icon: CheckCircle2,
    title: 'Issue Resolved',
    description: 'Field workers fix the problem and update status',
  },
];

const metrics = [
  { value: '70%', label: 'Faster Response', icon: Clock },
  { value: '3×', label: 'More Reports', icon: Eye },
  { value: '100%', label: 'Transparency', icon: Shield },
];

const hazardTypes = [
  { icon: Droplets, label: 'Flooding', emoji: '🌊' },
  { icon: Trash2, label: 'Waste', emoji: '🗑️' },
  { icon: Construction, label: 'Roads', emoji: '🚧' },
  { icon: Building2, label: 'Buildings', emoji: '🏗️' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">SafeCity</span>
          </div>
          <Link to="/login">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-success/5" />
        <div className="container mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-fade-in">
            <Shield className="w-4 h-4" />
            <span>Smart City Initiative</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
            Community Mass
            <br />
            <span className="text-primary">Hazard Reporting</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Empowering Citizens to Build Safer, Smarter Cities
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link to="/login">
              <Button size="lg" className="gap-2">
                <AlertTriangle className="w-5 h-5" />
                Report a Hazard
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="gap-2">
                <Eye className="w-5 h-5" />
                View City Safety
              </Button>
            </Link>
          </div>

          {/* Hazard Type Icons */}
          <div className="flex justify-center gap-6 mt-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
            {hazardTypes.map((type) => (
              <div key={type.label} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-2xl bg-card border border-border shadow-soft flex items-center justify-center text-2xl animate-float">
                  {type.emoji}
                </div>
                <span className="text-xs text-muted-foreground">{type.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A simple 4-step process to report and resolve community hazards
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-card hover:shadow-soft transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Making Real Impact
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              See how community-driven reporting transforms city safety
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-card border border-border rounded-2xl p-8 text-center shadow-card hover:shadow-elevated transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <metric.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{metric.value}</p>
                <p className="text-muted-foreground font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Make Your City Safer?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of citizens actively working to improve their communities
          </p>
          <Link to="/login">
            <Button size="lg" className="gap-2">
              Start Reporting Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">SafeCity</span>
            </div>
            
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About Us</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2024 SafeCity Municipal Corporation. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
