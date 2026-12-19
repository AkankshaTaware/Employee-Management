function EmployeeForm({
  formData,
  setFormData,
  handleSubmit,
  editId,
  clearForm,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {editId !== null ? "EDIT DETAILS" : "GET STARTED"}
          </p>
          <h2>{editId !== null ? "Update employee" : "Add a teammate"}</h2>
          <p className="section-description">
            {editId !== null
              ? "Make changes to this employee profile."
              : "Create a profile for someone on your team."}
          </p>
        </div>
        {editId !== null && (
          <button
            type="button"
            className="button button-secondary"
            onClick={clearForm}
          >
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="employee-form">
        <label>
          Employee name
          <input
            type="text"
            name="name"
            placeholder="e.g. Alex Morgan"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            placeholder="alex@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Department
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select a department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Sales">Sales</option>
          </select>
        </label>
        <label>
          Annual salary
          <input
            type="number"
            name="salary"
            min="0"
            step="1"
            placeholder="e.g. 55000"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="button button-primary">
            <span aria-hidden="true">{editId !== null ? "✓" : "+"}</span>
            {editId !== null ? "Save changes" : "Add teammate"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EmployeeForm;
