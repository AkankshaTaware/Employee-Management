function EmployeeList({ employees, editEmployee, deleteEmployee }) {
  return (
    <section className="panel employee-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR PEOPLE</p>
          <h2>Team directory</h2>
          <p className="section-description">
            Everyone on your team, in one view.
          </p>
        </div>
        <span className="employee-count">
          {employees.length} {employees.length === 1 ? "employee" : "employees"}
        </span>
      </div>

      {employees.length === 0 ? (
        <div className="empty-state">
          <h3>No employees yet</h3>
          <p>Add an employee using the form above to get started.</p>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Employee</th>
                <th scope="col">Department</th>
                <th scope="col">Annual salary</th>
                <th scope="col" className="actions-heading">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <span className="employee-name">{employee.name}</span>
                    <span className="employee-email">{employee.email}</span>
                  </td>
                  <td>
                    <span className="department-badge">{employee.department}</span>
                  </td>
                  <td>
                    ₹
                    {Number(employee.salary).toLocaleString("en-IN", {
                      maximumFractionDigits: 0,
                    })}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="button button-secondary"
                        onClick={() => editEmployee(employee)}
                        aria-label={`Edit ${employee.name}`}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="button button-danger"
                        onClick={() => deleteEmployee(employee.id)}
                        aria-label={`Delete ${employee.name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default EmployeeList;
