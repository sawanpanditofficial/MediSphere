import { AccessLogEntry } from '@/types';
import { DEMO_PATIENT } from './mock-data';

const STORAGE_KEY = 'medisphere_access_logs_v1';

export class AuditService {
  static getLogs(): AccessLogEntry[] {
    if (typeof window === 'undefined') {
      return DEMO_PATIENT.accessLogs;
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const seen = new Set<string>();
          const sanitized: AccessLogEntry[] = [];
          for (const item of parsed) {
            if (!item || typeof item !== 'object') continue;
            let id = item.id;
            if (!id || seen.has(id)) {
              id = `log-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
              item.id = id;
            }
            seen.add(id);
            sanitized.push(item);
          }
          return sanitized;
        }
      }
    } catch {
      // Fallback
    }
    return DEMO_PATIENT.accessLogs;
  }

  static logAccess(entry: Omit<AccessLogEntry, 'id' | 'timestamp'>): AccessLogEntry {
    const uniqueSuffix = Math.random().toString(36).substring(2, 9);
    const newEntry: AccessLogEntry = {
      id: `log-${Date.now()}-${uniqueSuffix}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ...entry
    };

    if (typeof window !== 'undefined') {
      try {
        const current = AuditService.getLogs();
        const updated = [newEntry, ...current.filter(l => l.id !== newEntry.id)];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to persist audit log', err);
      }
    }

    return newEntry;
  }
}
