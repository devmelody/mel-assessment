import { useState } from "react";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const prevLastDay = new Date(year, month, 0).getDate();
    const totalDays = lastDay.getDate();

    const days = [];

    for (let i = startDay; i > 0; i--) {
      days.push({
        day: prevLastDay - i + 1,
        isOtherMonth: true,
        key: `prev-${i}`,
      });
    }

    for (let i = 1; i <= totalDays; i++) {
      days.push({
        day: i,
        isToday:
          i === new Date().getDate() &&
          month === new Date().getMonth() &&
          year === new Date().getFullYear(),
        key: `current-${i}`,
      });
    }

    const totalCells = startDay + totalDays;
    const nextDays = 7 - (totalCells % 7);
    if (nextDays < 7) {
      for (let i = 1; i <= nextDays; i++) {
        days.push({ day: i, isOtherMonth: true, key: `next-${i}` });
      }
    }

    return days;
  };

  const monthYear = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() =>
            setCurrentDate(
              new Date(currentDate.setMonth(currentDate.getMonth() - 1)),
            )
          }
          className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          ←
        </button>
        <h2 className="text-lg font-semibold">{monthYear}</h2>
        <button
          onClick={() =>
            setCurrentDate(
              new Date(currentDate.setMonth(currentDate.getMonth() + 1)),
            )
          }
          className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 bg-gray-100 text-center font-bold">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border border-gray-300">
        {renderCalendar().map(({ day, isToday, isOtherMonth, key }) => (
          <div
            key={key}
            className={`h-20 border border-gray-300 p-2 text-sm relative ${
              isOtherMonth ? "text-gray-400" : ""
            } ${isToday ? "bg-yellow-200 font-bold" : ""} hover:bg-gray-100`}
          >
            <span>{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
