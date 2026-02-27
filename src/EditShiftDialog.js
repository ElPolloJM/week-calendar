import { useState, useEffect } from "react";
import { weekdays } from "./utils/utils.js";
import { departments } from "./data.js";

export default function EditShiftDialog({
  isOpen,
  closeDialog,
  selectedDay,
  existingShift,
  staffList,
  handleSave,
  filterByDept,
}) {
  const [selectedDays, setSelectedDays] = useState([]);
  const [startTime, setStartTime] = useState();
  const [endTime, setEndTime] = useState();
  const [assignedStaffId, setAssignedStaffId] = useState("");
  const [selectDepartment, setDepartment] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (existingShift) {
      setSelectedDays([existingShift.dayOfShift]);
      setDepartment(existingShift.department);
      setStartTime(existingShift.startTime);
      setEndTime(existingShift.finishTime);
      setAssignedStaffId(existingShift.assignedStaffId || "");
    } else {
      setSelectedDays(selectedDay ? [selectedDay] : []);
      setDepartment(filterByDept);
      setStartTime("");
      setEndTime("");
      setAssignedStaffId("");
    }
  }, [existingShift, selectedDay]);

  function handleDaySelection(day) {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  function handleEdit() {
    if (existingShift) {
      shiftData = {
        id: existingShift.id,
        dayOfShift: selectedDays,
        department: selectDepartment,
        startTime,
        finishTime: endTime,
        assignedStaffId: assignedStaffId,
        // ? assignedStaffId
        // : existingShift.assignedStaffId,
      };

      closeDialog();
      handleSave([shiftData]);
    } else {
      const shifts = selectedDays.map((shiftDay) => ({
        dayOfShift: shiftDay,
        startTime,
        finishTime: endTime,
        department: selectDepartment,
        assignedStaffId: assignedStaffId,
      }));
      closeDialog();
      handleSave(shifts);
    }
  }

  if (!isOpen) return null;

  return (
    <dialog
      onClick={closeDialog}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "left",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          height: "auto",
          width: 300,
          margin: "auto",
          padding: "2%",
          border: "2px solid #000",
          borderRadius: "10px",
          boxShadow: "2px solid black",
        }}
      >
        <div id="dialog-header" style={{ display: "flex" }}>
          <div id="dialog-title">
            {existingShift ? "Edit Shift" : "Add Shift"}
          </div>
          <button
            id="closeButton"
            onClick={closeDialog}
            style={{ marginLeft: "auto" }}
          >
            X
          </button>
        </div>
        <div
          style={{
            display: "inline-flex",
          }}
        >
          <div>
            <label>Department</label>
            <div>
              <select
                style={{
                  border: "solid 2px #505050",
                  borderRadius: "10px",
                }}
                onChange={(e) => setDepartment(e.target.value)}
              >
                {" "}
                <option value={"-all-"}></option>
                {departments.map((department) => (
                  <option
                    selected={
                      (existingShift &&
                        existingShift.department == department) ||
                      filterByDept == department
                    }
                    key={department}
                    value={department}
                  >
                    {department}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label>Comments</label>
            <input></input>
          </div>
        </div>
        <label>{existingShift ? "Day" : "Select day"}</label>
        <div
          style={{
            border: "solid 2px #505050",
            borderRadius: "10px",
            display: "grid",
            justifyContent: "left",
          }}
        >
          {existingShift ? (
            <div>
              <input
                type="checkbox"
                id={existingShift.day}
                checked={true}
                disabled={true}
              />
              <label>{existingShift.dayOfShift}</label>
            </div>
          ) : (
            weekdays.map((day) => (
              <div>
                <input
                  required
                  type="checkbox"
                  id={day}
                  checked={selectedDays.includes(day)}
                  onClick={() => handleDaySelection(day)}
                />
                <label for={day}>{day}</label>
              </div>
            ))
          )}
        </div>
        <label>Select Time</label>
        <div
          style={{
            border: "solid 2px #505050",
            borderRadius: "10px",
            display: "flex",
            margin: "auto",
            justifyContent: "space-evenly",
            //textAlign: "left",
          }}
        >
          <div
            style={{
              display: "grid",
            }}
          >
            <label> Start time </label>
            <input
              type="time"
              id="startTime"
              name="startTime"
              min="05:00"
              max="23:00"
              step="1800"
              value={startTime}
              required
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div
            style={{
              display: "grid",
            }}
          >
            <label> End Time </label>
            <input
              type="time"
              id="finishTime"
              name="appointment"
              min="05:00"
              max="23:00"
              step="1800"
              value={endTime}
              required
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>
        <label> Assign Staff Member </label>
        <div>
          <select onChange={(e) => setAssignedStaffId(e.target.value)}>
            <option value="">No staff assigned</option>
            {staffList.map((staff) => (
              <option
                value={staff.id}
                selected={
                  existingShift && existingShift.assignedStaffId == staff.id
                }
              >
                {staff.name}
              </option>
            ))}
          </select>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "end",
          }}
        >
          <button onClick={closeDialog}> Cancel </button>
          <button onClick={handleEdit}>
            {existingShift ? "Update Shift" : "Create Shift"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
