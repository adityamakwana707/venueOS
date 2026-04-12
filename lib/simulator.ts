import { Zone, Alert, CrowdLevel, Trend } from './types';
import { useVenueStore, EventScenario } from './useVenueStore';

let simulationInterval: ReturnType<typeof setInterval> | null = null;
let alertCounter = 100;

function computeLevel(occupancy: number, capacity: number): CrowdLevel {
  const ratio = occupancy / capacity;
  if (ratio < 0.5) return 'low';
  if (ratio < 0.7) return 'moderate';
  if (ratio < 0.85) return 'high';
  return 'critical';
}

function computeTrend(delta: number): Trend {
  if (delta > 5) return 'rising';
  if (delta < -5) return 'falling';
  return 'stable';
}

function getMultiplier(scenario: EventScenario): number {
  switch (scenario) {
    case 'halftime': return 2.5;
    case 'exit-rush': return 3.5;
    default: return 1.0;
  }
}

export function startSimulation() {
  if (simulationInterval) return; // Already running

  simulationInterval = setInterval(() => {
    const store = useVenueStore.getState();
    const { zones, alerts, scenario } = store;
    const multiplier = getMultiplier(scenario);

    const updatedZones: Zone[] = zones.map((zone) => {
      const baseFlowRate = 30;
      const rawDelta = (Math.random() * (baseFlowRate + 80) - 50) * multiplier;
      const delta = Math.round(rawDelta);

      let newOccupancy = Math.max(0, Math.min(zone.capacity, zone.currentOccupancy + delta));
      const newLevel = computeLevel(newOccupancy, zone.capacity);
      const newTrend = computeTrend(delta);
      const fillRate = parseFloat((delta / 5).toFixed(1));

      return {
        ...zone,
        currentOccupancy: newOccupancy,
        level: newLevel,
        trend: newTrend,
        fillRate,
        updatedAt: new Date().toISOString(),
      };
    });

    store.setZones(updatedZones);

    // Trigger alerts for critical/high zones with no open alert
    updatedZones.forEach((zone) => {
      if (zone.level === 'critical' || zone.level === 'high') {
        const hasOpenAlert = alerts.some(
          (a) => a.zoneId === zone.id && a.status === 'open'
        );
        if (!hasOpenAlert) {
          alertCounter++;
          const newAlert: Alert = {
            id: `alert-sim-${alertCounter}`,
            zoneId: zone.id,
            type: 'congestion',
            severity: zone.level === 'critical' ? 'critical' : 'high',
            message: `${zone.name} has reached ${zone.level} density (${Math.round((zone.currentOccupancy / zone.capacity) * 100)}% capacity). Immediate action recommended.`,
            status: 'open',
            assignedStaff: null,
            triggeredAt: new Date().toISOString(),
            resolvedAt: null,
          };
          store.addAlert(newAlert);
        }
      }
    });

    // Update vendor queue ETAs
    const updatedVendors = store.vendors.map((v) => {
      const delta = Math.round((Math.random() - 0.5) * 6);
      const newQueue = Math.max(1, Math.min(30, v.queueLength + delta));
      return {
        ...v,
        queueLength: newQueue,
        etaMinutes: Math.max(1, Math.round(newQueue * 0.6)),
        updatedAt: new Date().toISOString(),
      };
    });
    store.setVendors(updatedVendors);
  }, 5000);
}

export function stopSimulation() {
  if (simulationInterval) {
    clearInterval(simulationInterval);
    simulationInterval = null;
  }
}
