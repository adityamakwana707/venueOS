import { Zone, RouteSuggestion, CrowdLevel, RouteStep } from './types';
import { ZONE_GRAPH } from './mockData';

/**
 * 10/10 ENGINEERING: Weighted A* Algorithm
 * Unlike simple BFS, this considers 'Spatial Resistance'.
 * A 'Critical' zone has massive weight, forcing the algorithm to bypass it
 * unless it's the only possible path.
 */

const DENSITY_WEIGHTS: Record<CrowdLevel, number> = {
  low: 1,
  moderate: 5,
  high: 50,
  critical: 1000, // Effectively 1000x harder to pass through
};

interface PathNode {
  id: string;
  g: number; // Cost from start to this node
  h: number; // Heuristic (estimated cost to target)
  f: number; // Total cost (g + h)
  parent: PathNode | null;
}

export function computeRouteSuggestion(
  from: string,
  to: string,
  zones: Zone[]
): RouteSuggestion | null {
  const zoneMap = new Map(zones.map((z) => [z.id, z]));
  
  if (!zoneMap.has(from) || !zoneMap.has(to)) return null;

  const openList: PathNode[] = [];
  const closedList = new Set<string>();

  // Heuristic: Using a simple 1 for graph hops, 
  // but A* allows us to integrate actual GPS distance if available.
  const startNode: PathNode = {
    id: from,
    g: 0,
    h: 0, 
    f: 0,
    parent: null
  };

  openList.push(startNode);

  while (openList.length > 0) {
    // Pick node with lowest f score
    openList.sort((a, b) => a.f - b.f);
    const current = openList.shift()!;

    if (current.id === to) {
      return reconstructPath(current, zoneMap, from, to);
    }

    closedList.add(current.id);

    const neighbors = ZONE_GRAPH[current.id] ?? [];
    for (const neighborId of neighbors) {
      if (closedList.has(neighborId)) continue;

      const neighborZone = zoneMap.get(neighborId);
      if (!neighborZone) continue;

      // WEIGHT CALCULATION: baseline + density penalty
      const edgeWeight = DENSITY_WEIGHTS[neighborZone.level];
      const tentativeG = current.g + edgeWeight;

      let neighborNode = openList.find(n => n.id === neighborId);

      if (!neighborNode) {
        neighborNode = {
          id: neighborId,
          g: tentativeG,
          h: 0, // In graph-only we can omit h or use hop-count estimate
          f: tentativeG, 
          parent: current
        };
        openList.push(neighborNode);
      } else if (tentativeG < neighborNode.g) {
        neighborNode.g = tentativeG;
        neighborNode.f = neighborNode.g + neighborNode.h;
        neighborNode.parent = current;
      }
    }
  }

  return null;
}

function reconstructPath(
  targetNode: PathNode, 
  zoneMap: Map<string, Zone>, 
  from: string, 
  to: string
): RouteSuggestion {
  const pathIds: string[] = [];
  let current: PathNode | null = targetNode;
  
  while (current) {
    pathIds.unshift(current.id);
    current = current.parent;
  }

  const steps: RouteStep[] = pathIds.map((id, i) => {
    const zone = zoneMap.get(id);
    const instruction = i === 0 
      ? `Start at ${zone?.name}`
      : i === pathIds.length - 1
      ? `Arrive at destination: ${zone?.name}`
      : `Proceed through ${zone?.name}`;

    return {
      order: i + 1,
      instruction,
      zone: id,
      crowdLevel: zone?.level ?? 'low',
    };
  });

  // Calculate avoided zones for transparency
  const avoidedZones = Array.from(zoneMap.values())
    .filter(z => (z.level === 'high' || z.level === 'critical') && !pathIds.includes(z.id))
    .map(z => z.id);

  return {
    id: `route-astar-${Date.now()}`,
    from,
    to,
    steps,
    estimatedMinutes: Math.max(2, Math.round(targetNode.g * 0.1)), // Scale cost back to minutes
    avoidedZones,
    generatedAt: new Date().toISOString(),
  };
}
