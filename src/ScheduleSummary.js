import StaffScheduleRow from "./StaffScheduleRow.js";

export default function ScheduleSummary({ staffList, shifts, monday }) {
  const sortedShifts = shifts.sort(
    (a, b) => a.startTime.split(":")[0] - b.startTime.split(":")[0]
  );

  return (
    <>
      <table id="section-to-print">
        <thead>
          <tr>
            <th>Name</th>
            <th>Monday {monday}</th>
            <th>Tuesday {monday + 1}</th>
            <th>Wednesday {monday + 2}</th>
            <th>Thursday {monday + 3}</th>
            <th>Friday {monday + 4}</th>
            <th>Saturday {monday + 5}</th>
            <th>Sunday {monday + 6}</th>
            <th>Totals </th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((person) => (
            <StaffScheduleRow
              key={person.id + "row"}
              staffMember={person}
              allShifts={sortedShifts}
            />
          ))}
        </tbody>
      </table>
    </>
  );
}
