import {
  calculateDurationInHs,
  timeToMinutes,
  timeToNumber,
} from "./utils/utils";

export default function ShiftCard({
  shift,
  onEditShift,
  onDeleteShift,
  staffMembers,
}) {
  const shiftCardStyle = {
    gridRowStart: timeToNumber(shift.startTime) - 3,

    gridRowEnd: timeToNumber(shift.finishTime) - 3,
    margin: "1px",
    padding: "5px",
    transition: "shadow",
    cursor: "pointer",
    backgroundColor: shift.assignedStaffId ? "#a3f3" : "",
    borderColor: "blue",
    border: shift.assignedStaffId ? "" : "dotted black 1px",
    borderRadius: "10px",
    fontSize: "60%",
    minWidth: "max-content",
  };
  const staffName = staffMembers.find(
    (s) => s.id === shift.assignedStaffId
  )?.name;
  const duration = calculateDurationInHs(shift.finishTime, shift.startTime);
  return (
    <div
      className="shift-card"
      style={shiftCardStyle}
      onClick={(e) => {
        e.stopPropagation();
        onEditShift(shift);
      }}
    >
      <div
        className="hide"
        onClick={(e) => {
          e.stopPropagation();
          onDeleteShift(shift);
        }}
      >
        X
      </div>
      <div>
        {shift.startTime} - {shift.finishTime}
        {duration >= 6 ? (
          <span>
            {" "}
            <br /> 30' break{" "}
          </span>
        ) : (
          ""
        )}
        <br />
        {shift.department}
        <br />
        {staffName ? (
          staffName
        ) : (
          <span style={{ fontSize: "smaller" }}>No staff Assigned</span>
        )}
        <br />
      </div>
    </div>
  );
}
