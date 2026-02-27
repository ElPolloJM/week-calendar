import { useState } from "react";
import StaffEditRow from "./StaffEditRow";
export default function EditStaffWindow({
  view,
  staff,
  handleEditStaff,

  handleDeleteStaff,
}) {
  const [addingStaff, setAddingStaff] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDepartment, setNewDepartment] = useState("");
  const [newHs, setNewHs] = useState("");

  function toggleAddingStaff() {
    setAddingStaff(!addingStaff);
  }
  function handleAddStaff() {
    toggleAddingStaff();
    const newStaffMember = {
      name: newName,
      department: newDepartment,
      contractedHs: newHs,
    };
    handleEditStaff(newStaffMember);
    setNewName("");
    setNewDepartment("");
    setNewHs("");
  }

  function handleDeleteStaffButton(person) {
    handleDeleteStaff(person);
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Contracted Hs</th>
        </tr>
      </thead>
      <tbody>
        {staff.map((person) => (
          <StaffEditRow
            key={person.id}
            person={person}
            editStaffMember={handleEditStaff}
            deleteStaffMember={handleDeleteStaffButton}
          />
        ))}
        <tr>
          <td
            style={{ display: addingStaff ? "table-cell" : "none" }}
            contentEditable={addingStaff}
            onBlur={(e) => setNewName(e.target.innerHTML)}
          >
            {newName}
          </td>
          <td
            style={{ display: addingStaff ? "table-cell" : "none" }}
            contentEditable={addingStaff}
            onBlur={(e) => setNewDepartment(e.target.innerHTML)}
          >
            {newDepartment}
          </td>
          <td
            style={{ display: addingStaff ? "table-cell" : "none" }}
            contentEditable={addingStaff}
            onBlur={(e) => setNewHs(e.target.innerHTML)}
          >
            {newHs}
          </td>
          <td>
            <button onClick={addingStaff ? handleAddStaff : toggleAddingStaff}>
              {addingStaff ? "Save" : "Add"}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
