export type CrowdLevel = 'low' | 'moderate' | 'high' | 'critical';
export type Trend = 'rising' | 'stable' | 'falling';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type AlertStatus = 'open' | 'acknowledged' | 'resolved';
export type AlertType = 'congestion' | 'medical' | 'security' | 'fire';
export type ZoneType = 'concourse' | 'gate' | 'food' | 'exit' | 'seating';
export type StaffRole = 'steward' | 'medic' | 'security' | 'supervisor';
export type StaffStatus = 'available' | 'assigned' | 'off-duty';

export interface Zone {
  id: string;
  name: string;
  type: ZoneType;
  capacity: number;
  currentOccupancy: number;
  level: CrowdLevel;
  trend: Trend;
  fillRate: number;
  polygonPoints: [number, number][];
  updatedAt: string;
}

export interface Alert {
  id: string;
  zoneId: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  status: AlertStatus;
  assignedStaff: string | null;
  triggeredAt: string;
  resolvedAt: string | null;
}

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  status: StaffStatus;
  assignedZone: string | null;
  phone: string;
  lastUpdated: string;
}

export interface Vendor {
  id: string;
  name: string;
  zone: string;
  cuisine: string;
  queueLength: number;
  etaMinutes: number;
  isOpen: boolean;
  menuHighlights: string[];
  updatedAt: string;
}

export interface RouteStep {
  order: number;
  instruction: string;
  zone: string;
  crowdLevel: CrowdLevel;
}

export interface RouteSuggestion {
  id: string;
  from: string;
  to: string;
  steps: RouteStep[];
  estimatedMinutes: number;
  avoidedZones: string[];
  generatedAt: string;
}
