import type { CalendarEvent } from '../types';

const CRLF = '\r\n';

const icsHeader = `BEGIN:VCALENDAR${CRLF}` +
    `VERSION:2.0${CRLF}` +
    `PRODID:-//Your Company//Your Product//EN${CRLF}` +
    `CALSCALE:GREGORIAN${CRLF}` +
    `METHOD:PUBLISH${CRLF}`;

const icsFooter = `END:VCALENDAR${CRLF}`;

/**
 * Converts a CalendarEvent object into a string formatted according to the iCalendar specification for an event (VEVENT).
 * The function constructs the VEVENT entry by including all relevant properties of the event, 
 * such as UID, timestamps, summary, description, location, status, sequence number, category, and color.
 * Optional properties are included only if they are defined in the event object.
 * 
 * @param event the event to be converted into an ics event text
 * @returns the ics event text for the given CalendarEvent
 */
export const generateEvent = (event: CalendarEvent): string => {
    const { uid, timestamp, summary, description, 
        location, dtStart, dtEnd, status, sequence, category, color } = event;

    return `BEGIN:VEVENT${CRLF}` +
        `UID:${uid}${CRLF}` +
        `DTSTAMP:${timestamp}${CRLF}` +
        `DTSTART:${dtStart}${CRLF}` +
        `DTEND:${dtEnd}${CRLF}` +
        `SUMMARY:${summary}${CRLF}` +
        `CLASS:PUBLIC${CRLF}` +
        `DESCRIPTION:${description}${CRLF}` +
        (location ? `LOCATION:${location}${CRLF}` : '') +
        (status ? `STATUS:${status}${CRLF}` : '') +
        (sequence !== undefined ? `SEQUENCE:${sequence}${CRLF}` : '') +
        (category !== undefined ? `CATEGORIES:${category}${CRLF}` : '') +
        (color ? `X-GOOGLE-CALENDAR-COLOR:${color}${CRLF}` : '') +
        (color ? `X-APPLE-CALENDAR-COLOR:${color}${CRLF}` : '') +
        `END:VEVENT${CRLF}`;
};

/**
 * Generates the text for an ICS file based on the provided calendar events.
 * The function constructs the ICS file by combining a header, 
 * the individual event entries, and a footer.
 * 
 * @param events events to be added to the ICS file
 * @returns the text for an ics file
 */
export const generateIcsString = (events: CalendarEvent[]): string => {
    const eventStrings = events.map(generateEvent).join('');
    return icsHeader + eventStrings + icsFooter;
};

/**
 * Generates a download link for an ICS file based on the provided calendar events.
 * The function first generates the ICS file content as a string, then creates a Blob from that string,
 * and finally generates a URL for the Blob that can be used as a download link.
 * 
 * @param events events to be added to the ICS file
 * @returns a URL that can be used to download the generated ICS file
 */
export const generateIcsDownloadLink = (events: CalendarEvent[]): string => {
    const icsString = generateIcsString(events);
    const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8;' });
    return URL.createObjectURL(blob);
}