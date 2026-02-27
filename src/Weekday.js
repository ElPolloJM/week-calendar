//import { staffMembers } from "./data.js";
import ShiftCard from "./ShiftCard.js";

export default function Weekday({
  today,
  onAddShift,
  allShifts,
  onEditShift,
  onDeleteShift,
  staffMembers,
  number,
}) {
  const dayShifts = allShifts.filter((shift) => shift.dayOfShift == today);

  return (
    <div key={today} className="calendar-day" onClick={() => onAddShift(today)}>
      <p className="day-name">
        {today} {number}
      </p>
      {dayShifts.length > 0 &&
        dayShifts.map((shift) => (
          <ShiftCard
            key={shift.id}
            shift={shift}
            onEditShift={onEditShift}
            onDeleteShift={onDeleteShift}
            staffMembers={staffMembers}
          />
        ))}
    </div>
  );
}
