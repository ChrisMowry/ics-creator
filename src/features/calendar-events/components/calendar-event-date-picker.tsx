
import DatePicker from "react-datepicker";

interface CalendarEventDatePickerProps {
    label: string;
    value: Date | null;
    onChange: (date: Date | null) => void;
}

export const CalendarEventDatePicker: React.FC<CalendarEventDatePickerProps> = 
    ({label, value, onChange}) => {
    return (
        <>
            <label htmlFor="date" className="block mb-1">{label}</label>
            <DatePicker 
                selected={value} 
                onChange={onChange}
                dateFormat="MM/dd/yyyy"
                className="date-picker-input"
                wrapperClassName="date-picker-wrapper"
            />
        </>
    );
};