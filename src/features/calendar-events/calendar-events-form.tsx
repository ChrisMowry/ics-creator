import { CalendarEventDatePicker } from "./components/calendar-event-date-picker";
import { CATAGORIES } from "./utils/constants"

export const CalendarEventsForm = () => {
    return (
        <form>   
            <label htmlFor="summary">Summary:</label>   
            <input type="text" id="summary" name="summary" required />

            <label htmlFor="description">Description:</label>
            <textarea id="description" name="description"></textarea>

            <label htmlFor="location">Location:</label>
            <input type="text" id="location" name="location" />

            <select name="category" id="category">
                {CATAGORIES.map((category) => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>

            <CalendarEventDatePicker label="Start Date:" value={null} onChange={() => {}} />

            <CalendarEventDatePicker label="End Date:" value={null} onChange={() => {}} />

        </form>
    );
}