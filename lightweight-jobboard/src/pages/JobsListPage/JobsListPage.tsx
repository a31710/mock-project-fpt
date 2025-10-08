import React, { useState } from "react";
import { useJobs, useJobsActions } from "../../features/jobs/hooks";
import { JobsSearch } from "../../components/Jobs/JobsSearch/JobsSearch";
import { JobsFilter } from "../../components/Jobs/JobsFilter/JobsFilter";
import { JobsTable } from "../../components/Jobs/JobsTable/JobsTable";
import { JobsPagination } from "../../components/Jobs/JobsPagination/JobsPagination";
import { useNavigate } from "react-router-dom";
import "./JobsListPage.css";

export const JobsListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filters, setFilters] = useState<{ location: string; type: string }>({
    location: "",
    type: "",
  });

  const { jobs, loading, error, totalCount, page } = useJobs(searchTerm, filters);
  const { deleteJob, toggleVisibility, changePage } = useJobsActions();
  const navigate = useNavigate();

  const jobsPerPage = 5;
  const totalPages = Math.ceil(totalCount / jobsPerPage);

  /**
   * Clear all filters and reset page
   */
  const handleClearAll = () => {
    setSearchTerm("");
    setFilters({ location: "", type: "" });
    changePage(1);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="jobs-list-page">
      <h2 className="jobs-title">Job Listings</h2>

      <div className="jobs-toolbar">
        <JobsSearch searchTerm={searchTerm} onSearch={setSearchTerm} />

        <JobsFilter
          location={filters.location}
          type={filters.type}
          onFilterChange={setFilters}
        />

        <div className="jobs-actions">
          <button className="btn btn-clear" onClick={handleClearAll}>
            Clear All
          </button>
          <button className="btn btn-add" onClick={() => navigate("/jobs/new")}>
            + Add Job
          </button>
        </div>
      </div>

      <JobsTable
        jobs={jobs}
        onToggleVisibility={toggleVisibility}
        onDelete={deleteJob}
      />

      <JobsPagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={changePage}
      />
    </div>
  );
};
