import { useState, useRef } from "react";

export default function StaffEditRow({
  person,
  editStaffMember,
  deleteStaffMember,
}) {
  const [editable, setEditable] = useState(false);
  const [data, setData] = useState({
    id: person.id,
    name: person.name,
    department: person.department,
    contractedHs: person.contractedHs,
    assignedHs: person.assignedHs,
  });
  const rowRef = useRef();

  function toggleEditable() {
    setEditable(!editable);
  }
  function handleChange(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function handleDelete(person) {
    deleteStaffMember(person);
  }

  function handleSave(person) {
    editStaffMember(person);
    toggleEditable();
  }

  return (
    <tr
      style={{
        backgroundColor: editable ? "orange" : "",
      }}
    >
      <td
        contentEditable={editable}
        onBlur={(e) => handleChange("name", e.target.innerHTML)}
      >
        {data.name}
      </td>
      <td
        contentEditable={editable}
        onBlur={(e) => handleChange("department", e.target.innerHTML)}
      >
        {data.department}
      </td>
      <td
        contentEditable={editable}
        onBlur={(e) => handleChange("contractedHs", Number(e.target.innerHTML))}
      >
        {data.contractedHs}
      </td>
      <td>
        <button onClick={!editable ? toggleEditable : () => handleSave(data)}>
          {editable ? "Save" : "Edit"}
        </button>
        <button onClick={() => handleDelete(data)}>Delete</button>
      </td>
    </tr>
  );
}
