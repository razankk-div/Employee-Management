import { useEffect, useState } from "react";

function Employees() {

 
  const [employees, setEmployees] = useState([]);

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");
  
  useEffect(() => {

  fetch("https://localhost:7149/api/employees")

    .then((response) => response.json())

    .then((data) => {

      setEmployees(data);

    })

    .catch((error) => {

      console.log(error);

    });

}, []);    

  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );
  
  

    if (confirmDelete) {

      setEmployees(
        employees.filter(
          (employee) => employee.id !== id
        )
      );

    }
  };

  const handleSave = () => {

    setEmployees(

      employees.map((employee) =>

        employee.id === selectedEmployee.id
          ? selectedEmployee
          : employee

      )

    );

    setSelectedEmployee(null);
  };

  const filteredEmployees = employees.filter((employee) => {

    const matchesSearch = employee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =

      departmentFilter === "All" ||

      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;

  });

  return (

    <div className="employees-page">

      <div className="employees-title">

        <h1>Employees</h1>

        <p>
          Manage and view all company employees.
        </p>

        <div className="employees-controls">

          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={departmentFilter}
            onChange={(e) =>
              setDepartmentFilter(e.target.value)
            }
          >

            <option value="All">
              All Departments
            </option>

            <option value="IT">
              IT
            </option>

            <option value="HR">
              HR
            </option>

            <option value="Finance">
              Finance
            </option>

            <option value="Marketing">
              Marketing
            </option>

            <option value="Design">
              Design
            </option>

            <option value="Sales">
              Sales
            </option>

          </select>

        </div>

        <h3 className="employee-count">

          Total Employees:
          {" "}
          {filteredEmployees.length}

        </h3>

      </div>

      <div className="employees-grid">

        {filteredEmployees.map((employee) => (

          <div
            className="employee-card"
            key={employee.id}
          >

            <div className="employee-icon">
              👤
            </div>

            <h2>{employee.name}</h2>

            <h3>{employee.position}</h3>

            <p>
              <strong>Department:</strong>
              {" "}
              {employee.department}
            </p>

            <p>
              <strong>Email:</strong>
              {" "}
              {employee.email}
            </p>

            <div className="employee-buttons">

              <button
                className="edit-btn"
                onClick={() =>
                  setSelectedEmployee(employee)
                }
              >
                Edit
              </button>

              {employee.name !== "Razan Basem" &&
               employee.name !== "Tareq narkosy" && (

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(employee.id)
                  }
                >
                  Delete
                </button>

              )}

            </div>

          </div>

        ))}

      </div>

      {selectedEmployee && (

        <div className="modal-overlay">

          <div className="edit-modal">

            <h2>Edit Employee</h2>

            <label>Full Name</label>

            <input
              type="text"
              value={selectedEmployee.name}
              onChange={(e) =>

                setSelectedEmployee({

                  ...selectedEmployee,

                  name: e.target.value,

                })

              }
            />

            <label>Position</label>

            <input
              type="text"
              value={selectedEmployee.position}
              onChange={(e) =>

                setSelectedEmployee({

                  ...selectedEmployee,

                  position: e.target.value,

                })

              }
            />

            <label>Department</label>

            <input
              type="text"
              value={selectedEmployee.department}
              onChange={(e) =>

                setSelectedEmployee({

                  ...selectedEmployee,

                  department: e.target.value,

                })

              }
            />

            <label>Email Address</label>

            <input
              type="email"
              value={selectedEmployee.email}
              onChange={(e) =>

                setSelectedEmployee({

                  ...selectedEmployee,

                  email: e.target.value,

                })

              }
            />

            <div className="modal-buttons">

              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  setSelectedEmployee(null)
                }
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Employees;