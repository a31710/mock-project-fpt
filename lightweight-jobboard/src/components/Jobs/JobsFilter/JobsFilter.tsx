import React, { memo, useCallback, type ChangeEvent } from "react";
import "./JobsFilter.css";

interface JobsFilterProps {
  location: string;
  type: string;
  onFilterChange: (filter: { location: string; type: string }) => void;
  locations?: string[];
  types?: string[];
}

export const JobsFilter: React.FC<JobsFilterProps> = memo(
  ({
    location,
    type,
    onFilterChange,
    locations = ["Hà Nội", "TP.HCM", "Đà Nẵng", "Remote"],
    types = ["Full-time", "Part-time", "Remote", "Internship", "Freelance"],
  }) => {

    /**
     * Handles change of the location select input
     * @param e ChangeEvent<HTMLSelectElement>
     */
    const handleLocationChange = useCallback(
      (e: ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({ location: e.target.value, type });
      },
      [onFilterChange, type]
    );

    /**
     * Handles change of the job type select input
     * @param e ChangeEvent<HTMLSelectElement>
     */
    const handleTypeChange = useCallback(
      (e: ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({ location, type: e.target.value });
      },
      [onFilterChange, location]
    );

    return (
      <div className="jobs-filter" aria-label="Job filters">
        <div className="jobs-filter-row">
          {/* Location filter */}
          <label className="jobs-filter-item">
            <span className="jobs-filter-label">Location</span>
            <select
              className="jobs-filter-select"
              value={location}
              onChange={handleLocationChange}
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </label>

          {/* Job type filter */}
          <label className="jobs-filter-item">
            <span className="jobs-filter-label">Type</span>
            <select
              className="jobs-filter-select"
              value={type}
              onChange={handleTypeChange}
            >
              <option value="">All Types</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    );
  }
);

export default JobsFilter;
