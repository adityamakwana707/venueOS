import { Zone, Alert, Staff, Vendor, CrowdLevel, Trend } from './types';

function computeLevel(occupancy: number, capacity: number): CrowdLevel {
  const ratio = occupancy / capacity;
  if (ratio < 0.5) return 'low';
  if (ratio < 0.7) return 'moderate';
  if (ratio < 0.85) return 'high';
  return 'critical';
}

// SVG polygon points for an 800x500 venue map
// Arranged in a 4x2 grid layout representing a stadium
const polygonMap: Record<string, [number, number][]> = {
  'zone-a1': [[20,20],[195,20],[195,225],[20,225]],
  'zone-b1': [[205,20],[390,20],[390,225],[205,225]],
  'zone-c1': [[400,20],[595,20],[595,225],[400,225]],
  'zone-d1': [[605,20],[780,20],[780,225],[605,225]],
  'zone-e1': [[20,235],[195,235],[195,480],[20,480]],
  'zone-f1': [[205,235],[390,235],[390,480],[205,480]],
  'zone-g1': [[400,235],[595,235],[595,480],[400,480]],
  'zone-h1': [[605,235],[780,235],[780,480],[605,480]],
};

const occupancies = [320, 850, 1620, 1740, 450, 980, 1280, 1900];

export const INITIAL_ZONES: Zone[] = [
  { id: 'zone-a1', name: 'North Gate',    type: 'gate',      capacity: 2000, currentOccupancy: occupancies[0], level: computeLevel(occupancies[0],2000), trend: 'stable',  fillRate: 2.1,  polygonPoints: polygonMap['zone-a1'], updatedAt: new Date().toISOString() },
  { id: 'zone-b1', name: 'South Gate',    type: 'gate',      capacity: 2000, currentOccupancy: occupancies[1], level: computeLevel(occupancies[1],2000), trend: 'rising',  fillRate: 8.4,  polygonPoints: polygonMap['zone-b1'], updatedAt: new Date().toISOString() },
  { id: 'zone-c1', name: 'Concourse A',   type: 'concourse', capacity: 2000, currentOccupancy: occupancies[2], level: computeLevel(occupancies[2],2000), trend: 'rising',  fillRate: 14.2, polygonPoints: polygonMap['zone-c1'], updatedAt: new Date().toISOString() },
  { id: 'zone-d1', name: 'Concourse B',   type: 'concourse', capacity: 2000, currentOccupancy: occupancies[3], level: computeLevel(occupancies[3],2000), trend: 'rising',  fillRate: 16.8, polygonPoints: polygonMap['zone-d1'], updatedAt: new Date().toISOString() },
  { id: 'zone-e1', name: 'Food Court 1',  type: 'food',      capacity: 2000, currentOccupancy: occupancies[4], level: computeLevel(occupancies[4],2000), trend: 'falling', fillRate: -3.2, polygonPoints: polygonMap['zone-e1'], updatedAt: new Date().toISOString() },
  { id: 'zone-f1', name: 'Food Court 2',  type: 'food',      capacity: 2000, currentOccupancy: occupancies[5], level: computeLevel(occupancies[5],2000), trend: 'stable',  fillRate: 1.8,  polygonPoints: polygonMap['zone-f1'], updatedAt: new Date().toISOString() },
  { id: 'zone-g1', name: 'East Exit',     type: 'exit',      capacity: 2000, currentOccupancy: occupancies[6], level: computeLevel(occupancies[6],2000), trend: 'rising',  fillRate: 11.4, polygonPoints: polygonMap['zone-g1'], updatedAt: new Date().toISOString() },
  { id: 'zone-h1', name: 'West Exit',     type: 'exit',      capacity: 2000, currentOccupancy: occupancies[7], level: computeLevel(occupancies[7],2000), trend: 'rising',  fillRate: 22.1, polygonPoints: polygonMap['zone-h1'], updatedAt: new Date().toISOString() },
];

export const INITIAL_ALERTS: Alert[] = [
  { id: 'alert-001', zoneId: 'zone-c1', type: 'congestion', severity: 'high',     message: 'Concourse A approaching 85% capacity. Fill rate exceeding threshold.',          status: 'open',         assignedStaff: null,      triggeredAt: new Date(Date.now()-300000).toISOString(), resolvedAt: null },
  { id: 'alert-002', zoneId: 'zone-b1', type: 'congestion', severity: 'high',     message: 'South Gate queue forming. Scan rate 240 per minute, above normal by 60%.',      status: 'open',         assignedStaff: null,      triggeredAt: new Date(Date.now()-420000).toISOString(), resolvedAt: null },
  { id: 'alert-003', zoneId: 'zone-h1', type: 'congestion', severity: 'critical', message: 'West Exit at 95% capacity. Immediate crowd steering intervention required.',      status: 'open',         assignedStaff: null,      triggeredAt: new Date(Date.now()-60000).toISOString(),  resolvedAt: null },
  { id: 'alert-004', zoneId: 'zone-d1', type: 'medical',    severity: 'medium',   message: 'Medical team requested at Concourse B. Possible heat exhaustion case reported.', status: 'acknowledged', assignedStaff: 'stf-003', triggeredAt: new Date(Date.now()-900000).toISOString(), resolvedAt: null },
  { id: 'alert-005', zoneId: 'zone-e1', type: 'security',   severity: 'low',      message: 'Minor disturbance at Food Court 1. Security requested to monitor.',             status: 'open',         assignedStaff: null,      triggeredAt: new Date(Date.now()-180000).toISOString(), resolvedAt: null },
];

export const INITIAL_STAFF: Staff[] = [
  { id: 'stf-001', name: 'Rajan Mehta',    role: 'supervisor', status: 'assigned',  assignedZone: 'zone-h1', phone: '+91-9876543210', lastUpdated: new Date().toISOString() },
  { id: 'stf-002', name: 'Priya Sharma',   role: 'steward',    status: 'assigned',  assignedZone: 'zone-c1', phone: '+91-9876543211', lastUpdated: new Date().toISOString() },
  { id: 'stf-003', name: 'Arjun Singh',    role: 'medic',      status: 'assigned',  assignedZone: 'zone-d1', phone: '+91-9876543212', lastUpdated: new Date().toISOString() },
  { id: 'stf-004', name: 'Kavya Nair',     role: 'security',   status: 'available', assignedZone: null,      phone: '+91-9876543213', lastUpdated: new Date().toISOString() },
  { id: 'stf-005', name: 'Dev Patel',      role: 'steward',    status: 'available', assignedZone: null,      phone: '+91-9876543214', lastUpdated: new Date().toISOString() },
  { id: 'stf-006', name: 'Meera Iyer',     role: 'security',   status: 'assigned',  assignedZone: 'zone-b1', phone: '+91-9876543215', lastUpdated: new Date().toISOString() },
  { id: 'stf-007', name: 'Vikram Das',     role: 'steward',    status: 'assigned',  assignedZone: 'zone-a1', phone: '+91-9876543216', lastUpdated: new Date().toISOString() },
  { id: 'stf-008', name: 'Ananya Roy',     role: 'medic',      status: 'available', assignedZone: null,      phone: '+91-9876543217', lastUpdated: new Date().toISOString() },
  { id: 'stf-009', name: 'Suresh Kumar',   role: 'steward',    status: 'assigned',  assignedZone: 'zone-g1', phone: '+91-9876543218', lastUpdated: new Date().toISOString() },
  { id: 'stf-010', name: 'Neha Gupta',     role: 'supervisor', status: 'available', assignedZone: null,      phone: '+91-9876543219', lastUpdated: new Date().toISOString() },
];

export const INITIAL_VENDORS: Vendor[] = [
  { id: 'vnd-001', name: 'Mumbai Bites',    zone: 'zone-e1', cuisine: 'Indian',    queueLength: 18, etaMinutes: 11, isOpen: true,  menuHighlights: ['Vada Pav', 'Pav Bhaji', 'Cutting Chai'],     updatedAt: new Date().toISOString() },
  { id: 'vnd-002', name: 'Delhi Dhaba',     zone: 'zone-e1', cuisine: 'Indian',    queueLength: 12, etaMinutes: 7,  isOpen: true,  menuHighlights: ['Chole Bhature', 'Aloo Tikki', 'Lassi'],       updatedAt: new Date().toISOString() },
  { id: 'vnd-003', name: 'Beverages Hub',   zone: 'zone-f1', cuisine: 'Beverages', queueLength: 6,  etaMinutes: 3,  isOpen: true,  menuHighlights: ['Cold Coffee', 'Lemonade', 'Energy Drinks'],   updatedAt: new Date().toISOString() },
  { id: 'vnd-004', name: 'Fast Food Zone',  zone: 'zone-f1', cuisine: 'Fast Food', queueLength: 22, etaMinutes: 14, isOpen: true,  menuHighlights: ['Burgers', 'Hot Dogs', 'Nachos'],              updatedAt: new Date().toISOString() },
  { id: 'vnd-005', name: 'South Spice',     zone: 'zone-e1', cuisine: 'South Indian', queueLength: 9, etaMinutes: 5, isOpen: true, menuHighlights: ['Dosa', 'Idli Sambar', 'Filter Coffee'],      updatedAt: new Date().toISOString() },
];

// Zone adjacency graph for route suggestions
export const ZONE_GRAPH: Record<string, string[]> = {
  'zone-a1': ['zone-c1', 'zone-d1'],
  'zone-b1': ['zone-c1', 'zone-d1'],
  'zone-c1': ['zone-a1', 'zone-b1', 'zone-e1', 'zone-f1'],
  'zone-d1': ['zone-a1', 'zone-b1', 'zone-e1', 'zone-f1'],
  'zone-e1': ['zone-c1', 'zone-d1', 'zone-g1', 'zone-h1'],
  'zone-f1': ['zone-c1', 'zone-d1', 'zone-g1', 'zone-h1'],
  'zone-g1': ['zone-e1', 'zone-f1'],
  'zone-h1': ['zone-e1', 'zone-f1'],
};
