import {
  weekdays,
  assignBreakToShift,
  calculateDurationInHs,
} from "./utils/utils.js";

export default function StaffScheduleRow({ staffMember, allShifts }) {
  const filteredShifts = allShifts.filter(
    (shift) => shift.assignedStaffId == staffMember.id
  );
  let totalHs = 0;

  filteredShifts.forEach((shift) => {
    totalHs += assignBreakToShift(
      calculateDurationInHs(shift.finishTime, shift.startTime)
    );
  });

  return (
    <tr>
      <td>{staffMember.name}</td>
      {weekdays.map((weekday) => (
        <td key={staffMember.id + weekday}>
          {filteredShifts.map(
            (shift) =>
              shift.dayOfShift == weekday && (
                <p key={shift.dayOfShift + shift.startTime}>
                  {shift.department != staffMember.department ? (
                    <>
                      {shift.department} <br />
                    </>
                  ) : (
                    ""
                  )}
                  {shift.startTime}-{shift.finishTime} <br />
                  {calculateDurationInHs(shift.finishTime, shift.startTime) >=
                  6 ? (
                    <>
                      <span style={{ fontSize: "smaller" }}>30' break</span>
                      <br />
                    </>
                  ) : (
                    ""
                  )}
                  <br />
                </p>
              )
          )}
        </td>
      ))}
      <td>
        {totalHs}/{staffMember.contractedHs}
        <span>hs</span>
        <br />
        {totalHs - staffMember.contractedHs}
      </td>
    </tr>
  );
}
