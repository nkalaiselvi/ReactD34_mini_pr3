import { useState } from "react";

function App() {
  const employees = [
    {
      id: 1,
      name: "Arun",
      role: "Developer",
      city: "Chennai",
      salary: 50000
    },
    {
      id: 2,
      name: "Priya",
      role: "Designer",
      city: "Madurai",
      salary: 45000
    },
    {
      id: 3,
      name: "Kumar",
      role: "Manager",
      city: "Coimbatore",
      salary: 60000
    }
  ];

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  function showDetails(employee) {
    setSelectedEmployee(employee);
  }

  return (
    <div>
      <h1>Employee Directory</h1>

      {employees.map((employee) => (
        <div
          key={employee.id}
          style={{
            border: "1px solid black",
            padding: "15px",
            margin: "10px",
            width: "250px"
          }}
        >
          <h2>{employee.name}</h2>
          <p>Role: {employee.role}</p>
          <p>City: {employee.city}</p>

          <button onClick={() => showDetails(employee)}>
            Show Details
          </button>
        </div>
      ))}

      {selectedEmployee && (
        <div>
          <h2>Employee Details</h2>

          <p>Name: {selectedEmployee.name}</p>
          <p>Role: {selectedEmployee.role}</p>
          <p>City: {selectedEmployee.city}</p>
          <p>Salary: ₹{selectedEmployee.salary}</p>
        </div>
      )}
    </div>
  );
}

export default App;