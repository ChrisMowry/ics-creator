
/**
 * CalendarEvent represents an event in the calendar system. 
 * It includes essential details such as the 
 * unique identifier, timestamps, summary, description, location, 
 * start and end times, status, and an optional sequence number for tracking updates.
 */
export type CalendarEvent = {
    uid: string; // Unique identifier for the event
    timestamp: string; // Creation or last modification time in UTC (e.g., 20260210T120000Z)
    summary: string;
    description?: string;
    location?: string; 
    dtStart: string; // Start time of the event in UTC (e.g., 20260215T140000Z)
    dtEnd: string; // End time of the event in UTC (e.g., 20260215T150000Z)
    status?: 'CONFIRMED' | 'TENTATIVE' | 'CANCELLED';
    sequence?: number; // Optional field to track event updates
    category?: Category; // Optional field to categorize the event (e.g., "Meeting", "Birthday")
    color?: string; // Optional field to specify a color for the event (e.g., "#039BE5")
};

export type Category = "HOLIDAY" | "NO-SCHOOL" | 
                        "NO-LATE-START" | "EARLY-RELEASE" | 
                        "EVENT" | "FIRST-LAST-DAY" | "SNOW-MAKE-UP";