import { Zone, RouteSuggestion, CrowdLevel, RouteStep } from './types';
import { ZONE_GRAPH } from './mockData';

export function computeRouteSuggestion(
  from: string,
  to: string,
  zones: Zone[],
  avoidLevels: CrowdLevel[] = []
): RouteSuggestion | null {
  const zoneMap = new Map(zones.map((z) => [z.id, z]));

  // BFS to find shortest path avoiding specified crowd levels
  const queue: string[][] = [[from]];
  const visited = new Set<string>([from]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];

    if (current === to) {
      // Build route steps
      const steps: RouteStep[] = path.map((zoneId, i) => {
        const zone = zoneMap.get(zoneId);
        const instructions = [
          `Start at ${zone?.name ?? zoneId}`,
          `Head through ${zone?.name ?? zoneId}`,
          `Continue through ${zone?.name ?? zoneId}`,
          `Proceed to ${zone?.name ?? zoneId}`,
          `Arrive at ${zone?.name ?? zoneId}`,
        ];
        return {
          order: i + 1,
          instruction: i === 0
            ? `Start at ${zone?.name ?? zoneId}`
            : i === path.length - 1
            ? `Arrive at ${zone?.name ?? zoneId}`
            : `Continue through ${zone?.name ?? zoneId}`,
          zone: zoneId,
          crowdLevel: zone?.level ?? 'low',
        };
      });

      const avoidedZones = zones
        .filter((z) => avoidLevels.includes(z.level) && !path.includes(z.id))
        .map((z) => z.id);

      return {
        id: `route-${Date.now()}`,
        from,
        to,
        steps,
        estimatedMinutes: Math.max(2, path.length * 2),
        avoidedZones,
        generatedAt: new Date().toISOString(),
      };
    }

    const neighbors = ZONE_GRAPH[current] ?? [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        const zone = zoneMap.get(neighbor);
        // Skip zones with avoided crowd levels (except the destination)
        if (neighbor !== to && zone && avoidLevels.includes(zone.level)) {
          continue;
        }
        visited.add(neighbor);
        queue.push([...path, neighbor]);
      }
    }
  }

  return null; // No path found
}
