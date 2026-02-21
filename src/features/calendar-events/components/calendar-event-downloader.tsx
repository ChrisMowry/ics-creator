
/** 
 * Component for downloading calendar events as an ICS file
*/
export const CalendarEventDownloader: React.FC<{ downloadLink: string }> = ({ downloadLink }) => {
    return (
        <a 
            href={downloadLink} 
            download="calendar-events.ics"
            className="inline-block bg-blue-500 text-white px-6 py-3 no-underline rounded text-base font-bold hover:bg-blue-600"
        >
            Download Calendar Events (.ics)
        </a>
    );
};