import { HazardReport, hazardTypeEmojis } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface MockMapProps {
  reports: HazardReport[];
  className?: string;
}

// Mock positions for zones
const zonePositions: Record<string, { top: string; left: string }> = {
  'Zone A': { top: '25%', left: '30%' },
  'Zone B': { top: '45%', left: '60%' },
  'Zone C': { top: '65%', left: '35%' },
  'Zone D': { top: '30%', left: '70%' },
};

const statusColors: Record<string, string> = {
  pending: 'bg-warning',
  'in-progress': 'bg-primary',
  resolved: 'bg-success',
};

export function MockMap({ reports, className }: MockMapProps) {
  // Group reports by zone
  const reportsByZone = reports.reduce((acc, report) => {
    if (!acc[report.zone]) {
      acc[report.zone] = [];
    }
    acc[report.zone].push(report);
    return acc;
  }, {} as Record<string, HazardReport[]>);

  return (
    <div className={cn('relative bg-muted/50 rounded-xl border border-border overflow-hidden', className)}>
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Zone markers */}
      {Object.entries(zonePositions).map(([zone, position]) => {
        const zoneReports = reportsByZone[zone] || [];
        const pendingCount = zoneReports.filter(r => r.status === 'pending').length;
        const inProgressCount = zoneReports.filter(r => r.status === 'in-progress').length;

        return (
          <div
            key={zone}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ top: position.top, left: position.left }}
          >
            <div className="bg-card border border-border rounded-lg p-3 shadow-soft min-w-[120px]">
              <p className="font-semibold text-sm text-foreground mb-2">{zone}</p>
              <div className="flex gap-2 text-xs">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-warning" />
                  {pendingCount}
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {inProgressCount}
                </span>
              </div>
            </div>
            
            {/* Pin markers for individual reports */}
            {zoneReports.slice(0, 3).map((report, index) => (
              <div
                key={report.id}
                className={cn(
                  'absolute w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-md transform hover:scale-110 transition-transform cursor-pointer',
                  statusColors[report.status]
                )}
                style={{
                  top: `${30 + index * 20}px`,
                  left: `${-20 + index * 25}px`,
                }}
                title={report.description}
              >
                {hazardTypeEmojis[report.type]}
              </div>
            ))}
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 border border-border">
        <p className="text-xs font-medium mb-2 text-foreground">Legend</p>
        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-warning" />
            <span>Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span>In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-success" />
            <span>Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
}
