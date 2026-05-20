function Departments() {

  const departments = [
    {
      id: 1,
      icon: "💻",
      name: "IT Department",
      employees: 2,
      description:
        "Handles software development and technical support.",
    },

    {
      id: 2,
      icon: "👥",
      name: "HR Department",
      employees: 2,
      description:
        "Manages employee relations and recruitment.",
    },

    {
      id: 3,
      icon: "💰",
      name: "Finance Department",
      employees: 2,
      description:
        "Responsible for budgets and financial operations.",
    },

    {
      id: 4,
      icon: "📢",
      name: "Marketing Department",
      employees: 1,
      description:
        "Promotes company services and branding.",
    },
    {
  id: 5,
  icon: "📦",
  name: "Logistics Department",
  employees: 1,
  description:
    "Handles shipping, delivery, and inventory management.",
},

{
  id: 6,
  icon: "🛡️",
  name: "Security Department",
  employees: 1,
  description:
    "Maintains company safety and security systems.",
},

{
  
  id: 7,
  icon: "📞",
  name: "Customer Support",
  employees: 2,
  description:
    "Provides assistance and support to customers.",
},

{
  id: 8,
  icon: "📈",
  name: "Sales Department",
  employees: 1,
  description:
    "Responsible for increasing company sales and revenue.",
},
  ];

  return (
    <div className="departments-page">

      <div className="departments-header">

        <h1>Departments</h1>

        <p>
          Manage and organize all company departments.
        </p>

      </div>

      <div className="departments-container">

        {departments.map((department) => (

          <div className="department-card" key={department.id}>

            <h1>{department.icon}</h1>

            <h2>{department.name}</h2>

            <h3>{department.employees} Employees</h3>

            <p>{department.description}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Departments;