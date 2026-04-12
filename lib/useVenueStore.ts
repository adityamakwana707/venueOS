import { create } from 'zustand';
import { Zone, Alert, Staff, Vendor } from './types';
import { INITIAL_ZONES, INITIAL_ALERTS, INITIAL_STAFF, INITIAL_VENDORS } from './mockData';

export type EventScenario = 'normal' | 'halftime' | 'exit-rush';

interface VenueStore {
  zones: Zone[];
  alerts: Alert[];
  staff: Staff[];
  vendors: Vendor[];
  scenario: EventScenario;
  isLive: boolean;

  setZones: (zones: Zone[]) => void;
  setAlerts: (alerts: Alert[]) => void;
  setStaff: (staff: Staff[]) => void;
  setVendors: (vendors: Vendor[]) => void;
  updateZone: (zone: Zone) => void;
  addAlert: (alert: Alert) => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  assignStaffToAlert: (alertId: string, staffId: string) => void;
  dispatchStaff: (staffId: string, zoneId: string) => void;
  setScenario: (scenario: EventScenario) => void;
  setIsLive: (live: boolean) => void;
}

export const useVenueStore = create<VenueStore>((set) => ({
  zones: INITIAL_ZONES,
  alerts: INITIAL_ALERTS,
  staff: INITIAL_STAFF,
  vendors: INITIAL_VENDORS,
  scenario: 'normal',
  isLive: true,

  setZones: (zones) => set({ zones }),
  setAlerts: (alerts) => set({ alerts }),
  setStaff: (staff) => set({ staff }),
  setVendors: (vendors) => set({ vendors }),

  updateZone: (zone) =>
    set((state) => ({
      zones: state.zones.map((z) => (z.id === zone.id ? zone : z)),
    })),

  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
    })),

  acknowledgeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === alertId ? { ...a, status: 'acknowledged' } : a
      ),
    })),

  resolveAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === alertId
          ? { ...a, status: 'resolved', resolvedAt: new Date().toISOString() }
          : a
      ),
    })),

  assignStaffToAlert: (alertId, staffId) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === alertId ? { ...a, assignedStaff: staffId, status: 'acknowledged' } : a
      ),
    })),

  dispatchStaff: (staffId, zoneId) =>
    set((state) => ({
      staff: state.staff.map((s) =>
        s.id === staffId
          ? { ...s, status: 'assigned', assignedZone: zoneId, lastUpdated: new Date().toISOString() }
          : s
      ),
    })),

  setScenario: (scenario) => set({ scenario }),
  setIsLive: (isLive) => set({ isLive }),
}));
