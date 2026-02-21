interface CalendarEventTimePickerProps {
    label: string;
    time: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CalendarEventTimePicker: React.FC<CalendarEventTimePickerProps> = 
    ({label, time, onChange}) => {
    return (
        <>
            <label htmlFor="time" className="block mb-1">{label}</label>
            <input 
                type="time" 
                value={time} 
                onChange={onChange}
                className="w-full px-2 py-2 text-sm border border-gray-300 rounded box-border"
            />
        </>
    );
};