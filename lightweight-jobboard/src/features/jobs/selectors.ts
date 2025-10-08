import type { RootState } from "../../store/store";

export const selectJobsState = (state: RootState) => state.jobs;
export const selectAllJobs = (state: RootState) => state.jobs;
export const selectJobsLoading = (state: RootState) => state.jobs.loading;
export const selectJobsError = (state: RootState) => state.jobs.error;