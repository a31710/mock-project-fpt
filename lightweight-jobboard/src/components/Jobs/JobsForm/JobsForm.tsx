import React, { useState, useEffect, useMemo, useCallback, type ChangeEvent, type FormEvent } from "react";
import "./JobsForm.css";

/**
 * JobFormValues defines the structure of job data
 */
export type JobFormValues = {
  id?: string;
  company: string;
  title: string;
  location: string;
  type: string;
  level: string;
  salary: string;
  applicants: number;
  visibility: boolean;
  imageUrl: string;
  description?: string;
};

/** Default values for the form */
const DEFAULT_VALUES: JobFormValues = {
  company: "",
  title: "",
  location: "",
  type: "",
  level: "",
  salary: "",
  applicants: 0,
  visibility: true,
  imageUrl: "",
  description: "",
};

interface JobFormProps {
  initialValues?: Partial<JobFormValues>;
  readOnly?: boolean;
  mode?: "create" | "update" | "view";
  onSubmit?: (data: JobFormValues) => void | Promise<void>;
}

export const JobForm: React.FC<JobFormProps> = ({
  initialValues,
  readOnly = false,
  mode = "create",
  onSubmit,
}) => {
  const [formData, setFormData] = useState<JobFormValues>({
    ...DEFAULT_VALUES,
    ...(initialValues ?? {}),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync formData when initialValues change
  useEffect(() => {
    if (initialValues?.id) {
      setFormData((prev) => {
        if (prev.id === initialValues.id) return prev;
        return { ...DEFAULT_VALUES, ...initialValues };
      });
    } else {
      setFormData(DEFAULT_VALUES);
    }
  }, [initialValues]);

  /**
   * Handle changes for input, textarea, and select fields
   */
  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, type } = e.target;
      let value: string | number | boolean = e.target.value;

      if (type === "checkbox") {
        value = (e.target as HTMLInputElement).checked;
      }

      setFormData((prev) => ({ ...prev, [name]: value } as JobFormValues));
      setErrors((prev) => ({ ...prev, [name]: "" })); // clear error when user edits
    },
    []
  );

  /**
   * Validate required fields
   */
  const validate = useCallback((values: JobFormValues) => {
    const newErrors: Record<string, string> = {};
    if (!values.company.trim()) newErrors.company = "Company is required";
    if (!values.title.trim()) newErrors.title = "Title is required";
    if (!values.location.trim()) newErrors.location = "Location is required";
    if (!values.type.trim()) newErrors.type = "Type is required";
    if (!values.level.trim()) newErrors.level = "Level is required";
    if (!values.salary.trim()) newErrors.salary = "Salary is required";
    return newErrors;
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (readOnly || !onSubmit) return;

      const newErrors = validate(formData);
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      const payload: JobFormValues = {
        ...formData,
        applicants: mode === "create" ? 0 : formData.applicants,
      };

      onSubmit(payload);
    },
    [formData, onSubmit, readOnly, mode, validate]
  );

  /** Compute whether the form is valid */
  const isFormValid = useMemo(() => Object.keys(validate(formData)).length === 0, [
    formData,
    validate,
  ]);

  return (
    <form className="job-form" onSubmit={handleSubmit} noValidate>
      <div className="job-form-row">
        <label className="job-form-label">
          Company
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            readOnly={readOnly}
            className="job-form-input"
            placeholder="Company name"
          />
          {errors.company && <span className="error-text">{errors.company}</span>}
        </label>

        <label className="job-form-label">
          Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            readOnly={readOnly}
            className="job-form-input"
            placeholder="Job title"
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </label>
      </div>

      <div className="job-form-row">
        <label className="job-form-label">
          Location
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            readOnly={readOnly}
            className="job-form-input"
            placeholder="City / Remote"
          />
          {errors.location && <span className="error-text">{errors.location}</span>}
        </label>

        <label className="job-form-label">
          Type
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            disabled={readOnly}
            className="job-form-select"
          >
            <option value="">Select type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
            <option value="Internship">Internship</option>
            <option value="Freelance">Freelance</option>
          </select>
          {errors.type && <span className="error-text">{errors.type}</span>}
        </label>
      </div>

      <div className="job-form-row">
        <label className="job-form-label">
          Level
          <input
            name="level"
            value={formData.level}
            onChange={handleChange}
            readOnly={readOnly}
            className="job-form-input"
            placeholder="Junior / Mid / Senior"
          />
          {errors.level && <span className="error-text">{errors.level}</span>}
        </label>

        <label className="job-form-label">
          Salary (e.g. 800-1200 USD)
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            readOnly={readOnly}
            className="job-form-input"
            placeholder="min-max currency"
          />
          {errors.salary && <span className="error-text">{errors.salary}</span>}
        </label>
      </div>

      <div className="job-form-row">
        <label className="job-form-label checkbox-inline">
          <input
            type="checkbox"
            name="visibility"
            checked={Boolean(formData.visibility)}
            onChange={handleChange}
            disabled={readOnly}
          />
          <span className="checkbox-label">Visible</span>
        </label>
      </div>

      <label className="job-form-label">
        Image URL
        <input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          readOnly={readOnly}
          className="job-form-input"
          placeholder="https://..."
        />
      </label>

      <label className="job-form-label">
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          readOnly={readOnly}
          className="job-form-textarea"
        />
      </label>

      {!readOnly && (
        <div className="job-form-actions">
          <button type="submit" className="btn btn-primary" disabled={!isFormValid}>
            {mode === "create" ? "Create" : mode === "update" ? "Update" : "Save"}
          </button>
        </div>
      )}
    </form>
  );
};

export default JobForm;
