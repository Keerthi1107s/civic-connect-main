export type HazardType = 'flooding' | 'waste' | 'road' | 'building';
export type HazardStatus = 'pending' | 'in-progress' | 'resolved';
export type UserRole = 'citizen' | 'admin' | 'worker';

export interface HazardReport {
  id: string;
  type: HazardType;
  description: string;
  location: string;
  zone: string;
  photo: string;
  citizenName: string;
  citizenPhone: string;
  status: HazardStatus;
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  assignedWorker?: string;
}

export const hazardTypeLabels: Record<HazardType, string> = {
  flooding: '🌊 Flooding',
  waste: '🗑️ Waste Overflow',
  road: '🚧 Road Damage',
  building: '🏗️ Unsafe Building',
};

export const hazardTypeEmojis: Record<HazardType, string> = {
  flooding: '🌊',
  waste: '🗑️',
  road: '🚧',
  building: '🏗️',
};

export const statusColors: Record<HazardStatus, string> = {
  pending: 'warning',
  'in-progress': 'primary',
  resolved: 'success',
};

export const priorityColors: Record<string, string> = {
  low: 'muted',
  medium: 'warning',
  high: 'danger',
  critical: 'danger',
};

export const initialMockReports: HazardReport[] = [
  {
    id: '1',
    type: 'flooding',
    description: 'Heavy waterlogging near main junction causing traffic disruption',
    location: 'Main Street Junction, Ward 5',
    zone: 'Zone A',
    photo: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=400&h=300&fit=crop',
    citizenName: 'Rahul Sharma',
    citizenPhone: '+91 98765 43210',
    status: 'pending',
    priority: 'high',
    createdAt: '2024-01-15T09:30:00Z',
  },
  {
    id: '2',
    type: 'waste',
    description: 'Garbage dump overflowing for past 3 days, causing health hazard',
    location: 'Market Road, Ward 12',
    zone: 'Zone B',
    photo: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop',
    citizenName: 'Priya Patel',
    citizenPhone: '+91 87654 32109',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2024-01-14T14:20:00Z',
    assignedWorker: 'Suresh Kumar',
  },
  {
    id: '3',
    type: 'road',
    description: 'Large pothole causing accidents, multiple vehicles damaged',
    location: 'Ring Road, Sector 7',
    zone: 'Zone C',
    photo: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400&h=300&fit=crop',
    citizenName: 'Amit Verma',
    citizenPhone: '+91 76543 21098',
    status: 'resolved',
    priority: 'critical',
    createdAt: '2024-01-13T11:45:00Z',
    assignedWorker: 'Rajesh Singh',
  },
  {
    id: '4',
    type: 'building',
    description: 'Cracks visible on old building walls, residents concerned',
    location: 'Civil Lines, Ward 3',
    zone: 'Zone A',
    photo: 'https://images.unsplash.com/photo-1590274853856-f22d5ee3d228?w=400&h=300&fit=crop',
    citizenName: 'Sunita Devi',
    citizenPhone: '+91 65432 10987',
    status: 'pending',
    priority: 'high',
    createdAt: '2024-01-15T16:00:00Z',
  },
  {
    id: '5',
    type: 'flooding',
    description: 'Drain blockage causing water accumulation in residential area',
    location: 'Gandhi Nagar, Ward 8',
    zone: 'Zone B',
    photo: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop',
    citizenName: 'Mohan Das',
    citizenPhone: '+91 54321 09876',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2024-01-14T08:15:00Z',
    assignedWorker: 'Suresh Kumar',
  },
  {
    id: '6',
    type: 'waste',
    description: 'Industrial waste being dumped near school premises',
    location: 'Industrial Area, Zone D',
    zone: 'Zone D',
    photo: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=400&h=300&fit=crop',
    citizenName: 'Kavita Singh',
    citizenPhone: '+91 43210 98765',
    status: 'pending',
    priority: 'critical',
    createdAt: '2024-01-15T07:30:00Z',
  },
  {
    id: '7',
    type: 'road',
    description: 'Street lights not working on entire stretch, safety concern',
    location: 'MG Road, Ward 1',
    zone: 'Zone A',
    photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    citizenName: 'Deepak Gupta',
    citizenPhone: '+91 32109 87654',
    status: 'resolved',
    priority: 'medium',
    createdAt: '2024-01-12T19:45:00Z',
    assignedWorker: 'Rajesh Singh',
  },
  {
    id: '8',
    type: 'building',
    description: 'Unauthorized construction blocking emergency exit routes',
    location: 'New Colony, Ward 15',
    zone: 'Zone C',
    photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    citizenName: 'Rekha Yadav',
    citizenPhone: '+91 21098 76543',
    status: 'in-progress',
    priority: 'high',
    createdAt: '2024-01-13T13:20:00Z',
    assignedWorker: 'Amit Sharma',
  },
  {
    id: '9',
    type: 'flooding',
    description: 'Sewage overflow affecting multiple houses',
    location: 'Shanti Nagar, Ward 9',
    zone: 'Zone B',
    photo: 'https://images.unsplash.com/photo-1583245177184-4ab53b00fe85?w=400&h=300&fit=crop',
    citizenName: 'Vijay Kumar',
    citizenPhone: '+91 10987 65432',
    status: 'pending',
    priority: 'high',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '10',
    type: 'waste',
    description: 'Medical waste spotted near public park',
    location: 'Central Park, Ward 6',
    zone: 'Zone A',
    photo: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop',
    citizenName: 'Neha Sharma',
    citizenPhone: '+91 09876 54321',
    status: 'resolved',
    priority: 'critical',
    createdAt: '2024-01-11T15:30:00Z',
    assignedWorker: 'Suresh Kumar',
  },
  {
    id: '11',
    type: 'road',
    description: 'Missing manhole cover on busy road, extremely dangerous',
    location: 'Station Road, Ward 2',
    zone: 'Zone A',
    photo: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=300&fit=crop',
    citizenName: 'Arun Mishra',
    citizenPhone: '+91 98765 12340',
    status: 'in-progress',
    priority: 'critical',
    createdAt: '2024-01-14T18:00:00Z',
    assignedWorker: 'Rajesh Singh',
  },
  {
    id: '12',
    type: 'building',
    description: 'Balcony collapse risk in residential complex',
    location: 'Sunrise Apartments, Ward 11',
    zone: 'Zone C',
    photo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
    citizenName: 'Pooja Reddy',
    citizenPhone: '+91 87654 09871',
    status: 'pending',
    priority: 'critical',
    createdAt: '2024-01-15T12:15:00Z',
  },
];

export const workers = [
  { id: 'w1', name: 'Suresh Kumar', zone: 'Zone B' },
  { id: 'w2', name: 'Rajesh Singh', zone: 'Zone A' },
  { id: 'w3', name: 'Amit Sharma', zone: 'Zone C' },
  { id: 'w4', name: 'Vikram Rao', zone: 'Zone D' },
];

export const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];
