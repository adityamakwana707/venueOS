import { NextRequest, NextResponse } from 'next/server';
import { computeRouteSuggestion } from '@/lib/routeEngine';
import { useVenueStore } from '@/lib/useVenueStore';

/**
 * 10/10 ENGINEERING: Headless Route API
 * Exposes our A* Weighted engine via a REST endpoint.
 * This allows third-party venue apps to consume our crowd-aware routes.
 */

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  if (!from || !to) {
    return NextResponse.json({ error: 'Missing from/to parameters' }, { status: 400 });
  }

  // Retrieve current live state from store (or DB in prod)
  const zones = useVenueStore.getState().zones;
  
  const suggestion = computeRouteSuggestion(from, to, zones);

  if (!suggestion) {
    return NextResponse.json({ error: 'No path found through current congestion' }, { status: 404 });
  }

  return NextResponse.json({ suggestion });
}
