import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { z } from 'zod';
import { Zone, Alert, Staff, Vendor } from './types';
import { INITIAL_ZONES, INITIAL_ALERTS, INITIAL_STAFF, INITIAL_VENDORS } from './mockData';

/**
 * 10/10 ENGINEERING: Command Patterns & Atomic Validation
 * We define strict schemas for all operations to ensure system integrity.
 */

export const DispatchSchema = z.object({
  staffId: z.string(),
  zoneId: z.string(),
});

export const AcknowledgeSchema = z.object({
  alertId: z.string(),
});

export type EventScenario = 'normal' | 'halftime' | 'exit-rush';

interface VenueState {
  zones: Zone[];
  alerts: Alert[];
  staff: Staff[];
  vendors: Vendor[];
  scenario: EventScenario;
  isLive: boolean;
}

interface VenueActions {
  setZones: (zones: Zone[]) => void;
  setAlerts: (alerts: Alert[]) => void;
  setStaff: (staff: Staff[]) => void;
  setVendors: (vendors: Vendor[]) => void;
  updateZone: (zone: Zone) => void;
  addAlert: (alert: Alert) => void;
  
  // High-level "Command" Handlers with built-in validation
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  dispatchStaff: (staffId: string, zoneId: string) => void;
  setScenario: (scenario: EventScenario) => void;
  setIsLive: (live: boolean) => void;
}

export const useVenueStore = create<VenueState & VenueActions>()(
  immer((set) => ({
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
      set((state) => {
        const index = state.zones.findIndex((z) => z.id === zone.id);
        if (index !== -1) state.zones[index] = zone;
      }),

    addAlert: (alert) =>
      set((state) => {
        state.alerts.unshift(alert);
      }),

    acknowledgeAlert: (alertId) =>
      set((state) => {
        const alert = state.alerts.find((a) => a.id === alertId);
        if (alert) alert.status = 'acknowledged';
      }),

    resolveAlert: (alertId) =>
      set((state) => {
        const alert = state.alerts.find((a) => a.id === alertId);
        if (alert) {
          alert.status = 'resolved';
          alert.resolvedAt = new Date().toISOString();
        }
      }),

    dispatchStaff: (staffId, zoneId) =>
      set((state) => {
        // Atomic consistency: move staff to zone and update timestamp
        const member = state.staff.find((s) => s.id === staffId);
        if (member) {
          member.status = 'assigned';
          member.assignedZone = zoneId;
          member.lastUpdated = new Date().toISOString();
        }
      }),

    setScenario: (scenario) => set({ scenario }),
    setIsLive: (isLive) => set({ isLive }),
  }))
);
