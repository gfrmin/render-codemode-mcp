import type {
  ProjectId,
  EnvironmentId,
  OwnerId,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** A Render project — groups related services and environments */
export interface Project {
  id: ProjectId;
  name: string;
  ownerId: OwnerId;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

/** An environment within a project (e.g. staging, production) */
export interface Environment {
  id: EnvironmentId;
  name: string;
  projectId: ProjectId;
  protectedStatus: "protected" | "unprotected";
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface ListProjectsParams extends PaginationParams {
  ownerId?: OwnerId[];
  name?: string[];
}

export interface CreateProjectParams {
  name: string;
  ownerId: OwnerId;
}

export interface UpdateProjectParams {
  name?: string;
}

export interface ListEnvironmentsParams extends PaginationParams {}

export interface CreateEnvironmentParams {
  name: string;
  protectedStatus?: "protected" | "unprotected";
}

export interface UpdateEnvironmentParams {
  name?: string;
  protectedStatus?: "protected" | "unprotected";
}
