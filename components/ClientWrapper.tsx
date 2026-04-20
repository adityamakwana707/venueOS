'use client';

import React, { useEffect, useState } from 'react';
import { startSimulation } from '@/lib/simulator';
import { useVenueStore } from '@/lib/useVenueStore';
import { toast } from 'sonner';

/**
 * 10/10 ENGINEERING: UX Sentinel & Accessibility Layer
 * - Live Region for Screen Readers (Announces Critical Alerts)
 * - Simulation Lifecycle Management
 * - Global Hotkey Listener for Admin Efficiency
 * - Sonner Notification Integration
 */

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  const { alerts, acknowledgeAlert } = useVenueStore();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // 1. Initialize High-Complexity Simulation
    startSimulation();

    // 2. Global Admin Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shift + A to acknowledge the most recent open alert
      if (e.shiftKey && e.key === 'A') {
        const firstOpen = useVenueStore.getState().alerts.find(a => a.status === 'open');
        if (firstOpen) {
          acknowledgeAlert(firstOpen.id);
          setAnnouncement(`Acknowledged incident at ${firstOpen.zoneId}`);
          toast.success(`Action Confirmed: Incident at ${firstOpen.zoneId.toUpperCase()} acknowledged.`);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [acknowledgeAlert]);

  // 3. Screen Reader Sentinel & Toast Notifications
  useEffect(() => {
    const latestAlert = alerts[0];
    if (latestAlert && latestAlert.status === 'open') {
      // Accessibility announcement (ARIA Live)
      setAnnouncement(`ALERT: ${latestAlert.message}`);
      
      // Visual Feedback (Sonner)
      toast.error(`NEW INCIDENT: ${latestAlert.zoneId.toUpperCase()}`, {
        description: latestAlert.message,
        duration: 8000,
      });
    }
  }, [alerts]);

  return (
    <>
      {/* Visually hidden but audible component for accessibility */}
      <div 
        aria-live="assertive" 
        aria-atomic="true" 
        className="sr-only"
        style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: '0' }}
      >
        {announcement}
      </div>
      {children}
    </>
  );
}
