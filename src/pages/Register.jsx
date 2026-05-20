import { useState } from "react";

function Register() {

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [position, setPosition] = useState("");

  const [department, setDepartment] =
    useState("");

  const [phone, setPhone] = useState("");

  const [date, setDate] = useState("");

  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Employee Created Successfully ✅");

    console.log({

      fullName,

      email,

      position,

      department,

      phone,

      date,

      notes,

    });

    setFullName("");

    setEmail("");

    setPosition("");

    setDepartment("");

    setPhone("");

    setDate("");

    setNotes("");
  };

  return (

    <div className="register-page">

      <div className="register-box">

        <div className="register-left">

          <h1>Add New Employee</h1>

          <p>
            Create employee accounts and organize
            company staff professionally and efficiently.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="employee"
          />

        </div>

        <div className="register-right">

          <form
            className="register-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Position"
              value={position}
              onChange={(e) =>
                setPosition(e.target.value)
              }
            />

            <select
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
            >

              <option value="">
                Select Department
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

              <option value="Sales">
                Sales
              </option>

            </select>

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
            />

            <textarea
              placeholder="Employee Notes"
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
            ></textarea>

            <button type="submit">
              Create Employee
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Register;