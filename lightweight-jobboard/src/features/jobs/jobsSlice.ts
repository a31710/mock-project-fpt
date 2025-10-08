// jobsSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { Job } from "../../types/Job";

/** State interface for jobs */
interface JobsState {
  items: Job[];
  loading: boolean;
  error: string | null;
  page: number;
  limit: number;
  totalCount: number;
  selectedJob?: Job | null;
}

/** Initial state for jobs slice */
const initialState: JobsState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  limit: 5,
  totalCount: 0,
  selectedJob: null,
};

/** Parameters for fetching jobs */
interface FetchJobsParams {
  page: number;
  limit: number;
  search?: string;
  location?: string;
  type?: string;
}


export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async ({ page, limit, search, location, type }: FetchJobsParams) => {
    const params = new URLSearchParams();
    params.append("_page", page.toString());
    params.append("_limit", limit.toString());

    if (search) params.append("title_like", search);
    if (location) params.append("location", location);
    if (type) params.append("type", type);

    const res = await fetch(`http://localhost:5000/jobs?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to fetch jobs");

    const data = await res.json();
    const totalCount = Number(res.headers.get("X-Total-Count") ?? 0);

    return { data, total: totalCount };
  }
);

/**
 * Add a new job
 */
export const addJob = createAsyncThunk(
  "jobs/addJob",
  async (job: Job) => {
    const res = await axios.post<Job>("http://localhost:5000/jobs", job);
    return res.data;
  }
);

/**
 * Update an existing job
 */
export const updateJob = createAsyncThunk(
  "jobs/updateJob",
  async (job: Job) => {
    const res = await axios.put<Job>(`http://localhost:5000/jobs/${job.id}`, job);
    return res.data;
  }
);

/**
 * Fetch a single job by ID (for view/edit)
 */
export const fetchJobById = createAsyncThunk(
  "jobs/fetchJobById",
  async (id: string) => {
    const res = await axios.get<Job>(`http://localhost:5000/jobs/${id}`);
    return res.data;
  }
);

/**
 * Delete a job
 */
export const deleteJob = createAsyncThunk(
  "jobs/deleteJob",
  async (id: string) => {
    await axios.delete(`http://localhost:5000/jobs/${id}`);
    return id;
  }
);

/**
 * Toggle visibility of a job
 */
export const toggleVisibility = createAsyncThunk(
  "jobs/toggleVisibility",
  async ({ id, visibility }: { id: string; visibility: boolean }) => {
    const res = await axios.patch<Job>(`http://localhost:5000/jobs/${id}`, { visibility });
    return res.data;
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    /**
     * Set current page for pagination
     * @param state - Current JobsState
     * @param action - Payload containing new page number
     */
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchJobs
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.totalCount = action.payload.total;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Error fetching jobs";
      })

      // addJob
      .addCase(addJob.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // updateJob
      .addCase(updateJob.fulfilled, (state, action) => {
        const idx = state.items.findIndex((j) => j.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })

      // fetchJobById
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.selectedJob = action.payload;
      })

      // deleteJob
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.items = state.items.filter((job) => job.id !== action.payload);
      })

      // toggleVisibility
      .addCase(toggleVisibility.fulfilled, (state, action) => {
        const idx = state.items.findIndex((j) => j.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { setPage } = jobsSlice.actions;
export const jobsReducer = jobsSlice.reducer;
