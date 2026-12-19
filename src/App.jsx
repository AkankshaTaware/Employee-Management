import { useState } from "react";
import EmployeeForm from "./component/EmployeeForm.jsx";
import EmployeeList from "./component/EmployeeList.jsx";
import "./App.css";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  salary: "",
};

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Ketan",
      email: "ketan@gmail.com",
      department: "IT",
      salary: "350000",
    },
    {
      id: 2,
      name: "Ankasha",
      email: "ankasha@gmail.com",
      department: "IT",
      salary: "250000",
    },
    {
      id: 3,
      name: "Arti",
      email: "arti@gmail.com",
      department: "HR",
      salary: "150000",
    },
    {
      id: 4,
      name: "Prem",
      email: "prem@gmail.com",
      department: "Finance",
      salary: "500000",
    },
  ]);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const departmentCount = new Set(
    employees.map((employee) => employee.department),
  ).size;
  const annualPayroll = employees.reduce(
    (total, employee) => total + Number(employee.salary),
    0,
  );
  const formatRupees = (amount) =>
    `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

  const clearForm = () => {
    setFormData(emptyForm);
    setEditId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editId !== null) {
      setEmployees((currentEmployees) =>
        currentEmployees.map((employee) =>
          employee.id === editId ? { ...employee, ...formData } : employee,
        ),
      );
    } else {
      setEmployees((currentEmployees) => [
        ...currentEmployees,
        { id: Date.now(), ...formData },
      ]);
    }

    clearForm();
  };

  const editEmployee = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: employee.salary,
    });
    setEditId(employee.id);
  };

  const deleteEmployee = (id) => {
    setEmployees((currentEmployees) =>
      currentEmployees.filter((employee) => employee.id !== id),
    );

    if (id === editId) {
      clearForm();
    }
  };

  return (
    <main className="dashboard-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>PeopleDesk</span>
        </div>
        <div className="workspace-status">
          <span className="status-dot" />
          Team workspace
          <span className="admin-avatar">AD</span>
        </div>
      </header>

      <section className="welcome-section">
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>
            Your team, <span>at a glance.</span>
          </h1>
          <p className="page-description">
            A clearer view of your people, all in one place.
          </p>
        </div>
        <div className="welcome-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="stats-grid" aria-label="Team summary">
        <article className="stat-card stat-card-primary">
          <div className="stat-topline">
            <span className="stat-label">TEAM MEMBERS</span>
            <span className="stat-icon" aria-hidden="true">
              01
            </span>
          </div>
          <strong className="stat-value">{employees.length}</strong>
          <span className="stat-footnote">In your directory</span>
        </article>
        <article className="stat-card">
          <div className="stat-topline">
            <span className="stat-label">DEPARTMENTS</span>
            <span className="stat-icon stat-icon-lilac" aria-hidden="true">
              02
            </span>
          </div>
          <strong className="stat-value">{departmentCount}</strong>
          <span className="stat-footnote">Across your team</span>
        </article>
        <article className="stat-card">
          <div className="stat-topline">
            <span className="stat-label">ANNUAL PAYROLL</span>
            <span className="stat-icon stat-icon-mint" aria-hidden="true">
              ₹
            </span>
          </div>
          <strong className="stat-value stat-value-currency">
            {formatRupees(annualPayroll)}
          </strong>
          <span className="stat-footnote">Total yearly salaries</span>
        </article>
      </section>

      <section className="dashboard-grid" aria-label="Employee management">
        <EmployeeForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          editId={editId}
          clearForm={clearForm}
        />
        <EmployeeList
          employees={employees}
          editEmployee={editEmployee}
          deleteEmployee={deleteEmployee}
        />
      </section>

      <footer className="page-footer">
        <span>PeopleDesk</span>
        <span>Thoughtful tools for growing teams.</span>
      </footer>
    </main>
  );
}

export default App;
