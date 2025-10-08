import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import type { AppDispatch, RootState } from "../../store/store";
import {
  deleteJob,
  fetchJobs,
  setPage,
  toggleVisibility,
  addJob,
  updateJob,
  fetchJobById,
} from "./jobsSlice";
import type { Job } from "../../types/Job";

interface JobsFilters {
  location: string;
  type: string;
}

export function useJobs(
  searchTerm: string,
  filters: JobsFilters
) {
  const dispatch = useDispatch<AppDispatch>();

  // Select jobs state from Redux
  const { items, loading, error, page, limit, totalCount, selectedJob } = useSelector(
    (state: RootState) => state.jobs
  );

  /**
   * Reset page to 1 whenever search term or filters change
   */
  useEffect(() => {
    dispatch(setPage(1));
  }, [searchTerm, filters, dispatch]);

  /**
   * Fetch jobs whenever page, limit, searchTerm, or filters change
   */
  useEffect(() => {
    dispatch(
      fetchJobs({
        page,
        limit,
        search: searchTerm,
        location: filters.location,
        type: filters.type,
      })
    );
  }, [dispatch, page, limit, searchTerm, filters]);

  return { jobs: items, loading, error, page, limit, totalCount, selectedJob };
}

export function useJobsActions() {
  const dispatch = useDispatch<AppDispatch>();

  return {
    /**
     * Change current page
     * @param p - New page number
     */
    changePage: (p: number) => dispatch(setPage(p)),

    /**
     * Toggle visibility of a job
     * @param id - Job ID
     * @param visibility - New visibility state
     */
    toggleVisibility: (id: string, visibility: boolean) =>
      dispatch(toggleVisibility({ id, visibility })),

    /**
     * Delete a job
     * @param id - Job ID
     */
    deleteJob: (id: string) => dispatch(deleteJob(id)),

    /**
     * Add a new job
     * @param job - Job object to add
     */
    addJob: (job: Job) => dispatch(addJob(job)),

    /**
     * Update an existing job
     * @param job - Job object with updated data
     */
    updateJob: (job: Job) => dispatch(updateJob(job)),

    /**
     * Fetch a job by ID
     * @param id - Job ID
     */
    fetchJobById: (id: string) => dispatch(fetchJobById(id)),
  };
}
