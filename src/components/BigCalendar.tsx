import { Calendar, momentLocalizer, View, Views } from "react-big-calendar";
import moment from "moment";
import { calendarEvents } from "@/lib/data";
// @ts-ignore
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useCallback, useState } from "react";
import { ResponsiveContainer } from "recharts";

const localizer = momentLocalizer(moment);

const BigCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState<View>(Views.WORK_WEEK);
  const handleOnChangeView = (selectChangView: View) => {
    setView(selectChangView);
  };
  const onNavigate = useCallback((newDate: Date) => {
    setDate(newDate);
  }, []);
  return (
    
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        date={date}
        startAccessor='start'
        endAccessor='end'
        views={["work_week", "day"]}
        view={view}
        onView={handleOnChangeView}
        style={{ height: "98%" }}
        min={new Date(2026, 1, 0, 8, 0, 0)}
        max={new Date(2026, 1, 0, 17, 0, 0)}
      />
    
  );
};
export default BigCalendar;
