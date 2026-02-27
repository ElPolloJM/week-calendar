import {
  timeToMinutes,
  calculateDurationInHs,
  assignBreakToShift,
} from "./utils/utils";

export default function StaffMemberCard({ staffMember, shiftsList }) {
  const staffCardStyle = {
    width: "fit-content",
    border: "1px solid black",
    padding: "0 1%",
    borderRadius: "10px",
    //width: "50px",
    fontSize: "80%",
  };

  const staffMembersShifts = shiftsList.filter(
    (shift) => shift.assignedStaffId == staffMember.id
  );

  let totalHs = 0;

  staffMembersShifts.forEach((shift) => {
    totalHs += assignBreakToShift(
      calculateDurationInHs(shift.finishTime, shift.startTime)
    );
  });

  return (
    <div key={staffMember.id} style={staffCardStyle}>
      {staffMember.name}
      <br />
      <span style={totalHs > staffMember.contractedHs ? { color: "red" } : {}}>
        {totalHs}
      </span>
      <span style={{ fontSize: "10px" }}>hs</span>/{staffMember.contractedHs}
    </div>
  );
}
