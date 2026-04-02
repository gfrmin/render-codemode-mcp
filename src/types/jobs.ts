import type {
  JobId,
  JobStatus,
  ServiceId,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** A one-off job run on a Render service */
export interface Job {
  id: JobId;
  serviceId: ServiceId;
  startCommand: string;
  planId: string;
  status: JobStatus;
  createdAt: DateTimeString;
  startedAt: DateTimeString | null;
  finishedAt: DateTimeString | null;
}

export interface ListJobsParams extends PaginationParams {
  status?: JobStatus[];
  createdBefore?: DateTimeString;
  createdAfter?: DateTimeString;
}

export interface CreateJobParams {
  startCommand: string;
  planId?: string;
}
