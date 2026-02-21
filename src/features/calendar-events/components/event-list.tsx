import type { CalendarEvent } from "../types";
import { COLORS } from "../utils/constants";

interface EventListProps {
    events: CalendarEvent[];
    onDelete: (uid: string) => void;
    onEdit: (event: CalendarEvent) => void;
}

export const EventList: React.FC<EventListProps> = ({ events, onDelete, onEdit }) => {
    if (events.length === 0) {
        return (
            <div className="text-center text-gray-400 py-10 px-5">
                <p>No events added yet.</p>
                <p className="text-sm">Add your first event or import an ICS file!</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="mt-0">Events ({events.length})</h2>
            <ul className="list-none p-0 m-0">
                {events.map((event) => (
                    <li key={event.uid} className="border border-gray-300 p-2.5 mb-2.5 rounded">
                        <div className="flex justify-between items-start">
                            <div>
                                <strong>{event.summary}</strong>
                                {event.description && <p className="my-1">{event.description}</p>}
                                {event.location && <p className="my-1">📍 {event.location}</p>}
                                <p className="my-1 text-sm text-gray-600">
                                    {formatIcsDateTime(event.dtStart)} - {formatIcsDateTime(event.dtEnd)}
                                </p>
                                {event.category && (
                                    <span 
                                        className="text-xs px-2 py-0.5 text-white rounded"
                                        style={{ backgroundColor: COLORS[event.category] }}
                                    >
                                        {event.category}
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => onEdit(event)}
                                    className="bg-green-600 text-white border-none px-2.5 py-1 rounded cursor-pointer hover:bg-green-700"
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => onDelete(event.uid)}
                                    className="bg-red-500 text-white border-none px-2.5 py-1 rounded cursor-pointer hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

function formatIcsDateTime(icsDate: string): string {
    if (icsDate.length === 8) {
        const year = icsDate.substring(0, 4);
        const month = icsDate.substring(4, 6);
        const day = icsDate.substring(6, 8);
        return `${month}/${day}/${year} (All Day)`;
    }
    
    const year = icsDate.substring(0, 4);
    const month = icsDate.substring(4, 6);
    const day = icsDate.substring(6, 8);
    const hour = icsDate.substring(9, 11);
    const minute = icsDate.substring(11, 13);
    
    return `${month}/${day}/${year} ${hour}:${minute}`;
}