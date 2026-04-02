import type {
  BlueprintId,
  OwnerId,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** A Render Blueprint (Infrastructure as Code) */
export interface Blueprint {
  id: BlueprintId;
  name: string;
  status: BlueprintStatus;
  repo: string;
  branch: string;
  autoDeploy: boolean;
  lastSync: BlueprintSync | null;
  ownerId: OwnerId;
  dashboardUrl: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export type BlueprintStatus = "connected" | "disconnected";

/** A sync event for a blueprint */
export interface BlueprintSync {
  id: string;
  status: BlueprintSyncStatus;
  commitId: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export type BlueprintSyncStatus =
  | "created"
  | "in_progress"
  | "successful"
  | "failed"
  | "canceled";

export interface ListBlueprintsParams extends PaginationParams {
  name?: string[];
  ownerId?: OwnerId[];
}

export interface UpdateBlueprintParams {
  autoDeploy?: boolean;
  branch?: string;
}

/** Blueprint validation result */
export interface BlueprintValidation {
  valid: boolean;
  errors: string[];
  warnings: string[];
  previews: BlueprintPreview[];
}

export interface BlueprintPreview {
  name: string;
  type: string;
  action: "create" | "update" | "delete" | "no_change";
}
