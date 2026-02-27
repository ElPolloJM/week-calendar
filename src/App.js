import "./styles.css";
import Weekday from "./Weekday.js";
import EditShiftDialog from "./EditShiftDialog.js";
import "./utils/utils.js";
import { weekShifts, staffMembers, departments } from "./data.js";
import { startTransition, useState } from "react";
import { getFirstMondayOfWeek, getDateWeek, weekdays } from "./utils/utils.js";
import StaffMemberCard from "./staffMemberCard.js";
import ScheduleSummary from "./ScheduleSummary";
import EditStaffWindow from "./EditStaffWindow";

export default function App() {
  const [shifts, setShifts] = useState(weekShifts);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedShift, setSelectedShift] = useState();
  const [selectedDay, setSelectedDay] = useState();
  const [view, setView] = useState("calendar");
  const [staff, setStaff] = useState(staffMembers);
  const [filterBy, setFilterBy] = useState("-all-");
  const [weekNum, setWeekNum] = useState(() => getDateWeek() + 1);

  const monday = getFirstMondayOfWeek(weekNum).getDate();

  function handleModifyShifts(shiftsData) {
    shiftsData.forEach((shiftData) => {
      if ("id" in shiftData) {
        setShifts((prev) =>
          prev.map((shift) => {
            return shift.id === shiftData.id ? shiftData : shift;
          })
        );
      } else {
        const newShift = {
          ...shiftData,
          id: crypto.randomUUID(),
        };

        setShifts((prev) => [...prev, newShift]);
      }
    });
  }

  function handleAddShift(day) {
    setSelectedDay(day);
    setSelectedShift(null);
    setEditDialogOpen(true);
  }

  function handleEditShift(shift) {
    setSelectedShift(shift);
    setSelectedDay(shift.dayOfShift);
    setEditDialogOpen(true);
  }
  function deleteShift(shiftToDelete) {
    setShifts((prev) => prev.filter((shift) => shift.id !== shiftToDelete.id));
  }
  function toggleView() {
    view == "calendar" ? setView("spreadsheet") : setView("calendar");
  }
  function addStaff() {
    view != "staffView" ? setView("staffView") : setView("calendar");
  }

  function handleEditStaff(person) {
    if ("id" in person) {
      setStaff((prev) =>
        prev.map((pers) => {
          return pers.id === person.id ? person : pers;
        })
      );
    } else {
      const newStaff = {
        id: person.name,
        name: person.name,
        department: person.department,
        contractedHs: person.contractedHs,
        assignedHs: 0,
      };
      setStaff((prev) => [...prev, newStaff]);
    }
  }

  function handleDeleteStaff(personToDelete) {
    setStaff((prev) =>
      prev.filter((person) => person.id !== personToDelete.id)
    );
  }

  return (
    <div className="App">
      <div className="appNavBar">
        {view != "staffView" && (
          <>
            <span style={{ float: "left" }}>
              Week: {weekNum}{" "}
              <button onClick={() => setWeekNum(weekNum + 1)}>&#8679;</button>
              <button onClick={() => setWeekNum(weekNum - 1)}>&#8681;</button>
            </span>

            <select style={{}} onChange={(e) => setFilterBy(e.target.value)}>
              <option value={"-all-"}>-all departments-</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                window.print();
              }}
            >
              Print
            </button>
          </>
        )}
        <button onClick={toggleView} style={{ float: "right" }}>
          {view == "calendar" ? "Show Spreadsheet" : "Show Calendar"}
        </button>
      </div>
      <div
        className="calendarView"
        style={{
          display: view == "calendar" ? "block" : "none",
        }}
      >
        <div className="staff-cards">
          <button
            className="staff-button"
            onClick={addStaff}
            style={{ float: "left" }}
          >
            {view != "staffView" ? "Edit Staff" : "Back"}
          </button>
          {staff.map((person) => (
            <StaffMemberCard
              key={person.id}
              staffMember={person}
              shiftsList={shifts}
            />
          ))}
        </div>

        <div id="section-to-print" className="calendar-container">
          <div className="calendar">
            <div className="timeline">
              <div className="day-name"></div>
              <div>05:00 </div>
              <div>06:00 </div>
              <div>07:00 </div>
              <div>08:00 </div>
              <div>09:00 </div>
              <div>10:00 </div>
              <div>11:00 </div>
              <div>12:00 </div>
              <div>13:00 </div>
              <div>14:00 </div>
              <div>15:00 </div>
              <div>16:00 </div>
              <div>17:00 </div>
              <div>18:00 </div>
              <div>19:00 </div>
              <div>20:00 </div>
              <div>21:00 </div>
              <div>22:00 </div>
              <div>23:00 </div>
            </div>

            {weekdays.map((today, idx) => (
              <Weekday
                key={today}
                today={today}
                allShifts={
                  filterBy == "-all-"
                    ? shifts
                    : shifts.filter((shift) => shift.department == filterBy)
                }
                onAddShift={handleAddShift}
                onEditShift={(shift) => handleEditShift(shift)}
                onDeleteShift={(shift) => deleteShift(shift)}
                staffMembers={staff}
                number={monday + idx}
              />
            ))}
          </div>
        </div>
      </div>
      <EditShiftDialog
        isOpen={editDialogOpen}
        closeDialog={() => setEditDialogOpen(false)}
        selectedDay={selectedDay}
        existingShift={selectedShift}
        staffList={staff}
        handleSave={handleModifyShifts}
        filterByDept={filterBy}
      />
      <div style={{ display: view == "spreadsheet" ? "block" : "none" }}>
        <ScheduleSummary
          staffList={
            filterBy == "-all-"
              ? staff
              : staff.filter((member) => member.department == filterBy)
          }
          shifts={shifts}
          monday={monday}
        />
      </div>
      <div style={{ display: view == "staffView" ? "block" : "none" }}>
        <EditStaffWindow
          view={view}
          staff={staff}
          handleEditStaff={handleEditStaff}
          handleDeleteStaff={handleDeleteStaff}
        />
      </div>
    </div>
  );
}
