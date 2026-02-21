import { useState, useRef } from "react";
import { CalendarEventDatePicker } from "./components/calendar-event-date-picker";
import { CalendarEventDownloader } from "./components/calendar-event-downloader";
import { CalendarEventTimePicker } from "./components/calendar-event-time-picker";
import { EventList } from "./components/event-list";
import type { CalendarEvent, Category } from "./types";
import { CATAGORIES, COLORS } from "./utils/constants";
import { generateIcsDownloadLink } from "./utils/ics-generator";
import { parseIcsFile } from "./utils/ics-parser";
import "react-datepicker/dist/react-datepicker.css";

export const CalendarEventsForm: React.FC = () => {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [editingEventId, setEditingEventId] = useState<string | null>(null);
    const [summary, setSummary] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState<Category>("EVENT");
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [startTime, setStartTime] = useState("09:00");
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [endTime, setEndTime] = useState("10:00");
    const [isAllDay, setIsAllDay] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const formatDateTime = (date: Date, time: string, allDay: boolean): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        
        if (allDay) {
            return `${year}${month}${day}`;
        }
        
        const [hours, minutes] = time.split(":");
        return `${year}${month}${day}T${hours}${minutes}00Z`;
    };

    const parseIcsDateTime = (icsDate: string): { date: Date; time: string; isAllDay: boolean } => {
        const isAllDay = icsDate.length === 8;
        const year = parseInt(icsDate.substring(0, 4));
        const month = parseInt(icsDate.substring(4, 6)) - 1;
        const day = parseInt(icsDate.substring(6, 8));
        
        const date = new Date(year, month, day);
        
        if (isAllDay) {
            return { date, time: "09:00", isAllDay: true };
        }
        
        const hour = icsDate.substring(9, 11);
        const minute = icsDate.substring(11, 13);
        return { date, time: `${hour}:${minute}`, isAllDay: false };
    };

    const handleStartDateChange = (date: Date | null) => {
        setStartDate(date);
        if (date && !endDate) {
            setEndDate(date);
        }
    };

    const handleEdit = (event: CalendarEvent) => {
        setEditingEventId(event.uid);
        setSummary(event.summary);
        setDescription(event.description || "");
        setLocation(event.location || "");
        setCategory(event.category || "EVENT");
        
        const startInfo = parseIcsDateTime(event.dtStart);
        const endInfo = parseIcsDateTime(event.dtEnd);
        
        setStartDate(startInfo.date);
        setStartTime(startInfo.time);
        setEndDate(endInfo.date);
        setEndTime(endInfo.time);
        setIsAllDay(startInfo.isAllDay);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingEventId(null);
        setSummary("");
        setDescription("");
        setLocation("");
        setCategory("EVENT");
        setStartDate(null);
        setStartTime("09:00");
        setEndDate(null);
        setEndTime("10:00");
        setIsAllDay(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!startDate || !endDate) {
            alert("Please select both start and end dates");
            return;
        }

        if (editingEventId) {
            const updatedEvent: CalendarEvent = {
                uid: editingEventId,
                timestamp: formatDateTime(new Date(), "00:00", false),
                summary,
                description: description || undefined,
                location: location || undefined,
                dtStart: formatDateTime(startDate, startTime, isAllDay),
                dtEnd: formatDateTime(endDate, endTime, isAllDay),
                status: "CONFIRMED",
                category,
                color: COLORS[category],
            };

            setEvents(events.map(event => 
                event.uid === editingEventId ? updatedEvent : event
            ));
            setEditingEventId(null);
        } else {
            const newEvent: CalendarEvent = {
                uid: `${Date.now()}@ics-creator`,
                timestamp: formatDateTime(new Date(), "00:00", false),
                summary,
                description: description || undefined,
                location: location || undefined,
                dtStart: formatDateTime(startDate, startTime, isAllDay),
                dtEnd: formatDateTime(endDate, endTime, isAllDay),
                status: "CONFIRMED",
                category,
                color: COLORS[category],
            };

            setEvents([...events, newEvent]);
        }

        setSummary("");
        setDescription("");
        setLocation("");
        setCategory("EVENT");
        setStartDate(null);
        setStartTime("09:00");
        setEndDate(null);
        setEndTime("10:00");
        setIsAllDay(false);
    };

    const handleDelete = (uid: string) => {
        setEvents(events.filter((event) => event.uid !== uid));
    };

    const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result as string;
            if (!content) return;

            try {
                const importedEvents = parseIcsFile(content);
                if (importedEvents.length === 0) {
                    alert("No valid events found in the ICS file.");
                    return;
                }

                setEvents([...events, ...importedEvents]);
                alert(`Successfully imported ${importedEvents.length} event(s)!`);
                
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            } catch (error) {
                alert("Error parsing ICS file. Please ensure it's a valid calendar file.");
                console.error("ICS parsing error:", error);
            }
        };

        reader.readAsText(file);
    };

    const downloadLink = events.length > 0 ? generateIcsDownloadLink(events) : "";

    return (
        <div className="max-w-[1400px] mx-auto p-5">
            <h1 className="text-4xl font-bold mb-5">ICS Calendar Event Creator</h1>
            
            <div className="mb-5 p-4 bg-gray-100 rounded-lg flex justify-center items-center flex-wrap gap-2.5 max-h-[80vh]">
                <div>
                    <label 
                        htmlFor="ics-import" 
                        className="inline-block bg-blue-500 text-white px-5 py-2.5 rounded cursor-pointer text-sm font-bold hover:bg-blue-600"
                    >
                        📂 Import ICS File
                    </label>
                    <input
                        ref={fileInputRef}
                        id="ics-import"
                        type="file"
                        accept=".ics"
                        onChange={handleImportFile}
                        className="hidden"
                    />
                </div>
                {events.length > 0 && (
                    <div className="text-gray-600 text-sm">
                        {events.length} event{events.length !== 1 ? 's' : ''} loaded
                    </div>
                )}
            </div>
            
            <div className="flex gap-5 items-start min-h-0 h-[70vh]">
                <form onSubmit={handleSubmit} className={`flex-1 h-full border border-gray-300 p-5 rounded-lg ${editingEventId ? 'bg-yellow-50' : ''}`}>
                    {editingEventId && (
                        <div className="mb-4 p-2.5 bg-yellow-400 rounded flex justify-between items-center">
                            <strong>✏️ Editing Event</strong>
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="bg-gray-600 text-white px-2.5 py-1 border-none rounded cursor-pointer hover:bg-gray-700"
                            >
                                Cancel Edit
                            </button>
                        </div>
                    )}

                    <div className="mb-4">
                        <label htmlFor="summary" className="block mb-1 text-center">
                            Summary: <span className="text-red-600">*</span>
                        </label>
                        <div className="flex justify-center">
                            <input
                                type="text"
                                id="summary"
                                value={summary}
                                onChange={(e) => setSummary(e.target.value)}
                                required
                                className="w-4/5 px-2 py-2 text-sm border border-gray-300 rounded"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="description" className="block mb-1 text-center">
                            Description:
                        </label>
                        <div className="flex justify-center">
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-4/5 px-2 py-2 text-sm border border-gray-300 rounded min-h-[60px]"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="location" className="block mb-1 text-center">
                            Location:
                        </label>
                        <div className="flex justify-center">
                            <input
                                type="text"
                                id="location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-4/5 px-2 py-2 text-sm border border-gray-300 rounded"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="category" className="block mb-1 text-center">
                            Category:
                        </label>
                        <div className="flex justify-center">
                            <select
                                name="category"
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value as Category)}
                                className="w-4/5 px-2 py-2 text-sm border border-gray-300 rounded"
                            >
                                {CATAGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="flex items-center justify-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isAllDay}
                                onChange={(e) => setIsAllDay(e.target.checked)}
                                className="w-[18px] h-[18px] cursor-pointer"
                            />
                            <span>All Day Event</span>
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-5">
                        <div>
                            <CalendarEventDatePicker
                                label="Start Date:"
                                value={startDate}
                                onChange={handleStartDateChange}
                            />
                            {!isAllDay && (
                                <div className="mt-2.5">
                                    <CalendarEventTimePicker
                                        label="Start Time:"
                                        time={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    />
                                </div>
                            )}
                        </div>
                        <div>
                            <CalendarEventDatePicker
                                label="End Date:"
                                value={endDate}
                                onChange={setEndDate}
                            />
                            {!isAllDay && (
                                <div className="mt-2.5">
                                    <CalendarEventTimePicker
                                        label="End Time:"
                                        time={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`${editingEventId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-600 hover:bg-green-700'} text-white px-5 py-2.5 border-none rounded text-base cursor-pointer w-full`}
                    >
                        {editingEventId ? "Update Event" : "Add Event"}
                    </button>
                </form>

                <div className="flex-1 border border-gray-300 rounded-lg p-5 h-[70vh] overflow-y-auto flex flex-col">
                    <div className="flex-1 overflow-y-auto">
                        <EventList events={events} onDelete={handleDelete} onEdit={handleEdit} />
                    </div>
                    
                    {events.length > 0 && (
                        <div className="mt-5 text-center pt-5 border-t border-gray-300 flex-shrink-0">
                            <CalendarEventDownloader downloadLink={downloadLink} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
