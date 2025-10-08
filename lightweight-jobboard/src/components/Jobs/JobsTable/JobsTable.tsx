import React from "react";
import "./JobsTable.css";
import type { Job } from "../../../features/jobs/type";
import { useNavigate } from "react-router-dom";

interface JobsTableProps {
  /**
   * Array of job objects to display
   */
  jobs: Job[];
  /**
   * Callback to toggle job visibility
   * @param id - Job ID
   * @param visibility - New visibility state
   */
  onToggleVisibility: (id: string, visibility: boolean) => void;
  /**
   * Callback to delete a job
   * @param id - Job ID
   */
  onDelete: (id: string) => void;
}

export const JobsTable: React.FC<JobsTableProps> = ({
  jobs,
  onToggleVisibility,
  onDelete,
}) => {
  const navigate = useNavigate();

  /**
   * Navigate to job detail or edit page
   * @param id - Job ID
   * @param mode - "view" or "edit"
   */
  const handleNavigate = (id: string, mode: "view" | "edit") => {
    navigate(`/jobs/${id}?mode=${mode}`);
  };

  return (
    <table className="jobs-table">
      <thead>
        <tr>
          <th>Company</th>
          <th>Title</th>
          <th>Location</th>
          <th>Type</th>
          <th>Level</th>
          <th>Salary</th>
          <th>Applicants</th>
          <th>Visibility</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.id}>
            <td className="company-cell">
              {job.company_logo && job.company_logo.trim() !== "" ? (
                <img
                  src={job.company_logo}
                  alt={`${job.company} logo`} 
                  className="company-logo"
                />
              ) : (
                <div className="company-logo placeholder">No Logo</div>
              )}
              <span>{job.company}</span>
            </td>
            <td
              className="link-cell"
              onClick={() => handleNavigate(job.id, "view")}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === "Enter" || e.key === " ") handleNavigate(job.id, "view");
              }}
            >
              {job.title}
            </td>
            <td>{job.location}</td>
            <td>{job.type}</td>
            <td>{job.level}</td>
            <td>
              {job.salary
                ? `${job.salary.min} - ${job.salary.max} ${job.salary.currency}`
                : "-"}
            </td>
            <td>{job.applications_count}</td>
            <td>{job.visibility ? "Visible" : "Hidden"}</td>
            <td>
              <button
                className="toggle-btn"
                onClick={() => onToggleVisibility(job.id, !job.visibility)}
              >
                Toggle
              </button>
              <button
                className="edit-btn"
                onClick={() => handleNavigate(job.id, "edit")}
              >
                Edit
              </button>
              <button className="delete-btn" onClick={() => onDelete(job.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
