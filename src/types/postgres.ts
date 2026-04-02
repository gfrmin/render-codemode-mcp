import type {
  PostgresId,
  PostgresPlan,
  Region,
  OwnerId,
  DateTimeString,
  PaginationParams,
  SuspendedStatus,
} from "./common.js";

/** A managed Render Postgres database */
export interface Postgres {
  id: PostgresId;
  name: string;
  databaseName: string;
  databaseUser: string;
  plan: PostgresPlan;
  region: Region;
  status: PostgresStatus;
  version: string;
  ownerId: OwnerId;
  ipAllowList: IpAllowEntry[];
  primaryPostgresID: PostgresId | null;
  readReplicas: ReadReplica[];
  highAvailability: HighAvailability;
  diskSizeGB: number;
  storageAutoscalingEnabled: boolean;
  dashboardUrl: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  expiresAt: DateTimeString | null;
  suspended: SuspendedStatus;
}

export type PostgresStatus =
  | "creating"
  | "available"
  | "unavailable"
  | "suspended"
  | "restoring";

export interface IpAllowEntry {
  cidrBlock: string;
  description: string;
}

export interface ReadReplica {
  id: PostgresId;
  name: string;
}

export interface HighAvailability {
  enabled: boolean;
}

/** Postgres connection info */
export interface PostgresConnectionInfo {
  internalConnectionString: string;
  externalConnectionString: string;
  psqlCommand: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export interface ListPostgresParams extends PaginationParams {
  name?: string[];
  region?: Region[];
  status?: PostgresStatus[];
  ownerId?: OwnerId[];
  createdBefore?: DateTimeString;
  createdAfter?: DateTimeString;
  updatedBefore?: DateTimeString;
  updatedAfter?: DateTimeString;
}

export interface CreatePostgresParams {
  name: string;
  ownerId: OwnerId;
  plan: PostgresPlan;
  region?: Region;
  version?: string;
  databaseName?: string;
  databaseUser?: string;
  ipAllowList?: IpAllowEntry[];
  highAvailability?: { enabled: boolean };
  diskSizeGB?: number;
  storageAutoscalingEnabled?: boolean;
  readReplicas?: Array<{ name: string }>;
}

export interface UpdatePostgresParams {
  plan?: PostgresPlan;
  ipAllowList?: IpAllowEntry[];
  highAvailability?: { enabled: boolean };
  storageAutoscalingEnabled?: boolean;
}

export interface RecoverPostgresParams {
  targetId: PostgresId;
  recoveryTimeUTC: DateTimeString;
}
