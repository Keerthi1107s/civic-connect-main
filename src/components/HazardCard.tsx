import { HazardReport, hazardTypeEmojis } from '@/data/mockData';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { MapPin, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface HazardCardProps {
  report: HazardReport;
  showCitizen?: boolean;
  onClick?: () => void;
}

export function HazardCard({ report, showCitizen = false, onClick }: HazardCardProps) {
  const timeAgo = formatDistanceToNow(new Date(report.createdAt), { addSuffix: true });

  return (
    <div
      onClick={onClick}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all cursor-pointer group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={report.photo}
          alt={report.type}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-medium">
            {hazardTypeEmojis[report.type]} {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <PriorityBadge priority={report.priority} />
        </div>
      </div>

      <div className="p-4 space-y-3">
        <p className="text-sm text-foreground line-clamp-2">{report.description}</p>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{report.location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{timeAgo}</span>
          </div>
          <StatusBadge status={report.status} />
        </div>

        {showCitizen && (
          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Reported by <span className="font-medium text-foreground">{report.citizenName}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
