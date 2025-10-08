import api from "../../services/api";
import type { Job } from "./type";



export const fetchJobsApi = async (): Promise<Job[]> => {
  const res = await api.get("/jobs");
  return res.data;
};

export const createJobApi = async (payload: Partial<Job>): Promise<Job> => {
  const res = await api.post("/jobs", payload);
  return res.data;
};

export const updateJobApi = async (id: number, payload: Partial<Job>): Promise<Job> => {
  const res = await api.put(`/jobs/${id}`, payload);
  return res.data;
};

export const deleteJobApi = async (id: number): Promise<void> => {
  await api.delete(`/jobs/${id}`);
};

export const toggleVisibilityApi = async (id: number, visibility: boolean): Promise<Job> => {
  const res = await api.patch(`/jobs/${id}`, { visibility });
  return res.data;
};
