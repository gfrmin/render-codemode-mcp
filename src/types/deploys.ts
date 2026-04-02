import type {
  DeployStatus,
  DateTimeString,
  DeployId,
  ServiceId,
  ClearCache,
  PaginationParams,
} from "./common.js";

/** A deployment of a Render service */
export interface Deploy {
  id: DeployId;
  commit: DeployCommit | null;
  image: DeployImage | null;
  status: DeployStatus;
  trigger: DeployTriggerInfo;
  finishedAt: DateTimeString | null;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface DeployCommit {
  id: string;
  message: string;
  createdAt: DateTimeString;
}

export interface DeployImage {
  ref: string;
  sha: string;
  registryCredential: string;
}

export interface DeployTriggerInfo {
  type: "api" | "deploy_hook" | "manual" | "github" | "gitlab" | "new_commit" | "rollback";
  finishedAt: DateTimeString | null;
}

/** Parameters for listing deploys */
export interface ListDeploysParams extends PaginationParams {
  startTime?: DateTimeString;
  endTime?: DateTimeString;
}

/** Parameters for triggering a new deploy */
export interface TriggerDeployParams {
  clearCache?: ClearCache;
  commitId?: string;
  imageUrl?: string;
}

/** Parameters for rolling back */
export interface RollbackDeployParams {
  deployId: DeployId;
}
