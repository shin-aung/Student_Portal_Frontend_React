import { useMemo, useState } from "react";
import { roleOptions } from "./roleOptions";
import { validateEmail } from "../../utils/validation";
import type { UserRole } from "../../types/users";

type FormValues = {
  email: string;
  role: UserRole | "";
};

type FormErrors = {
  email?: string;
  role?: string;
  submit?: string;
};

export default function CreateUserForm() {
  const [form, setForm] = useState<FormValues>({
    email: "",
    role: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const isValid = useMemo(() => {
    return validateEmail(form.email) && form.role !== "";
  }, [form.email, form.role]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      submit: undefined,
    }));

    setSuccessMessage("");
  }

  function validateForm(values: FormValues): FormErrors {
    const newErrors: FormErrors = {};

    if (!values.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!values.role) {
      newErrors.role = "Please select a user type.";
    }

    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setSuccessMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email.trim().toLowerCase(),
          role: form.role,
        }),
      });

      if (!response.ok) {
        let message = "Failed to create user.";

        try {
          const data = await response.json();
          message = data?.message || message;
        } catch {
          // Ignore JSON parse failure
        }

        throw new Error(message);
      }

      setSuccessMessage("User created successfully.");
      setForm({ email: "", role: "" });
      setErrors({});
    } catch (error) {
      setErrors({
        submit:
          error instanceof Error ? error.message : "Something went wrong.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setForm({ email: "", role: "" });
    setErrors({});
    setSuccessMessage("");
  }

  return (
    <div className="page-shell">
      <div className="page-card">
        <div className="page-header">
          <div>
            <p className="eyebrow">AceTek College</p>
            <h1>Create User</h1>
            <p className="page-subtitle">
              Add a new portal account and assign the correct user type.
            </p>
          </div>
          <div className="header-badge">Admin Panel</div>
        </div>

        <div className="page-divider" />

        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="user@acetek.edu"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="role">User Type</label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
              >
                <option value="">Select user type</option>
                {roleOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.role && <p className="field-error">{errors.role}</p>}
            </div>
          </div>

          <div className="info-panel">
            <h3>User Types</h3>
            <ul>
              <li>
                <strong>Student</strong> – can access grades, attendance,
                assignments, and timetable.
              </li>
              <li>
                <strong>Teacher</strong> – can manage classes, attendance, and
                grading.
              </li>
              <li>
                <strong>Admin</strong> – can manage operational portal features.
              </li>
              <li>
                <strong>Super Admin</strong> – full system-level access.
              </li>
              <li>
                <strong>Parent</strong> – can monitor linked student
                information.
              </li>
            </ul>
          </div>

          {errors.submit && <div className="alert alert-error">{errors.submit}</div>}
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Reset
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting || !isValid}
            >
              {isSubmitting ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}