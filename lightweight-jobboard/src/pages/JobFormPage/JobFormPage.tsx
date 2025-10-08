// src/pages/JobFormPage/JobFormPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useJobsActions } from "../../features/jobs/hooks";
import { JobForm, type JobFormValues } from "../../components/Jobs/JobsForm/JobsForm";
import type { Job, Salary } from "../../types";

/**
 * JobFormPage component
 * Handles creating, viewing, and editing a job
 */
export const JobFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get("mode") || "view";

  const { updateJob, addJob, fetchJobById } = useJobsActions();

  const [jobData, setJobData] = useState<Job | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * Fetch job data if editing/viewing an existing job
   */
  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetchJobById(id)
      .unwrap()
      .then((data: Job) => setJobData(data))
      .catch((err) => console.error("fetchJobById failed", err))
      .finally(() => setLoading(false));
  }, [id]);

  /**
   * Map Job object to JobFormValues for form initialValues
   */
  const mapJobToFormValues = (job: Job): JobFormValues => {
    const salaryStr = job.salary
      ? `${job.salary.min}-${job.salary.max} ${job.salary.currency}`
      : "";

    return {
      id: job.id,
      company: job.company ?? "",
      title: job.title ?? "",
      location: job.location ?? "",
      type: job.type ?? "",
      level: job.level ?? "",
      salary: salaryStr,
      applicants: job.applications_count ?? 0,
      visibility: job.visibility ?? true,
      imageUrl: job.company_logo ?? "",
      description: job.description ?? "",
    };
  };

  /**
   * Parse salary string from form into Salary object
   */
  const parseSalaryString = (s: string): Salary | undefined => {
    if (!s || s.trim() === "") return undefined;
    const match = s.trim().match(/^(\d+)(?:-(\d+))?\s*([A-Za-z]+)?$/);
    if (!match) return undefined;

    const min = Number(match[1]);
    const max = match[2] ? Number(match[2]) : min;
    const currency = match[3] ?? "USD";

    return { min, max, currency };
  };

  /**
   * Convert JobFormValues to Partial<Job> for API payload
   */
  const formValuesToPayload = (fv: JobFormValues): Partial<Job> => {
    const salary = parseSalaryString(fv.salary);
    return {
      company: fv.company,
      title: fv.title,
      description: fv.description,
      location: fv.location,
      type: fv.type,
      level: fv.level,
      salary,
      applications_count: fv.applicants,
      visibility: fv.visibility,
      company_logo: fv.imageUrl,
    };
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (data: JobFormValues) => {
    const payload = formValuesToPayload(data);

    try {
      if (id) {
        await updateJob({ ...(payload as any), id }).unwrap();
      } else {
        await addJob(payload as any).unwrap();
      }
      navigate("/jobs");
    } catch (err) {
      console.error("save job failed", err);
    }
  };

  if (id && loading) return <div>Loading...</div>;

  /**
   * Determine form mode: create, update, view
   */
  const formMode: "create" | "update" | "view" =
    !id ? "create" : mode === "edit" ? "update" : "view";

  return (
    <div>
      <h2>
        {formMode === "create"
          ? "Add Job"
          : formMode === "update"
          ? "Edit Job"
          : "Job Detail"}
      </h2>

      <JobForm
        initialValues={id && jobData ? mapJobToFormValues(jobData) : undefined}
        readOnly={formMode === "view"}
        mode={formMode}
        onSubmit={formMode !== "view" ? handleSubmit : undefined}
      />
    </div>
  );
};
