import type { CalendarEvent, Category } from '../types';

/**
 * Parses an ICS file string and extracts calendar events
 * @param icsContent - The content of the ICS file as a string
 * @returns Array of CalendarEvent objects
 */
export const parseIcsFile = (icsContent: string): CalendarEvent[] => {
    const events: CalendarEvent[] = [];
    const lines = icsContent.split(/\r?\n/);
    
    let currentEvent: Partial<CalendarEvent> | null = null;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        if (line === 'BEGIN:VEVENT') {
            currentEvent = {};
        } else if (line === 'END:VEVENT' && currentEvent) {
            if (currentEvent.uid && currentEvent.dtStart && currentEvent.dtEnd && currentEvent.summary) {
                events.push(currentEvent as CalendarEvent);
            }
            currentEvent = null;
        } else if (currentEvent) {
            const colonIndex = line.indexOf(':');
            if (colonIndex === -1) continue;
            
            const key = line.substring(0, colonIndex);
            const value = line.substring(colonIndex + 1);
            
            switch (key) {
                case 'UID':
                    currentEvent.uid = value;
                    break;
                case 'DTSTAMP':
                    currentEvent.timestamp = value;
                    break;
                case 'DTSTART':
                case 'DTSTART;VALUE=DATE':
                    currentEvent.dtStart = value;
                    break;
                case 'DTEND':
                case 'DTEND;VALUE=DATE':
                    currentEvent.dtEnd = value;
                    break;
                case 'SUMMARY':
                    currentEvent.summary = value;
                    break;
                case 'DESCRIPTION':
                    currentEvent.description = value;
                    break;
                case 'LOCATION':
                    currentEvent.location = value;
                    break;
                case 'STATUS':
                    currentEvent.status = value as 'CONFIRMED' | 'TENTATIVE' | 'CANCELLED';
                    break;
                case 'SEQUENCE':
                    currentEvent.sequence = parseInt(value);
                    break;
                case 'CATEGORIES':
                    currentEvent.category = value as Category;
                    break;
                case 'X-GOOGLE-CALENDAR-COLOR':
                case 'X-APPLE-CALENDAR-COLOR':
                    if (!currentEvent.color) {
                        currentEvent.color = value;
                    }
                    break;
            }
        }
    }
    
    return events;
};
