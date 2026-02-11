
import DatePicker from "react-datepicker";

interface CalendarEventDatePickerProps {
    label: string; // label for the date picker
    value: Date | null; // current value
    onChange: (date: Date | null) => void; // callback to notify parent
}

export const CalendarEventDatePicker: React.FC<CalendarEventDatePickerProps> = 
    ({label, value, onChange}) => {
    return (
        <>
            <label htmlFor="date">${label}</label>
            <DatePicker selected={value} onChange={onChange} />
        </>
    );
};