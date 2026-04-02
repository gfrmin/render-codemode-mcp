import type {
  KeyValueId,
  Plan,
  Region,
  OwnerId,
  MaxmemoryPolicy,
  DateTimeString,
  PaginationParams,
  SuspendedStatus,
} from "./common.js";

/** A managed Render Key Value (Redis-compatible) store */
export interface KeyValue {
  id: KeyValueId;
  name: string;
  plan: Plan;
  region: Region;
  status: KeyValueStatus;
  ownerId: OwnerId;
  maxmemoryPolicy: MaxmemoryPolicy;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  suspended: SuspendedStatus;
  dashboardUrl: string;
}

export type KeyValueStatus =
  | "creating"
  | "available"
  | "unavailable"
  | "suspended";

/** Key Value connection info */
export interface KeyValueConnectionInfo {
  internalConnectionString: string;
  externalConnectionString: string;
  redisCLICommand: string;
}

export interface ListKeyValueParams extends PaginationParams {
  name?: string[];
  region?: Region[];
  ownerId?: OwnerId[];
  createdBefore?: DateTimeString;
  createdAfter?: DateTimeString;
  updatedBefore?: DateTimeString;
  updatedAfter?: DateTimeString;
}

export interface CreateKeyValueParams {
  name: string;
  ownerId: OwnerId;
  plan: Plan;
  region?: Region;
  maxmemoryPolicy?: MaxmemoryPolicy;
  ipAllowList?: Array<{ cidrBlock: string; description: string }>;
}

export interface UpdateKeyValueParams {
  plan?: Plan;
  maxmemoryPolicy?: MaxmemoryPolicy;
  ipAllowList?: Array<{ cidrBlock: string; description: string }>;
}
