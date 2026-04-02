/** Render service types */
export type ServiceType =
  | "web_service"
  | "static_site"
  | "private_service"
  | "background_worker"
  | "cron_job";

/** Render deployment regions */
export type Region =
  | "oregon"
  | "ohio"
  | "virginia"
  | "frankfurt"
  | "singapore";

/** Service plan tiers */
export type Plan =
  | "free"
  | "starter"
  | "standard"
  | "pro"
  | "pro_plus"
  | "pro_max"
  | "pro_ultra";

/** Supported native runtimes */
export type Runtime =
  | "node"
  | "python"
  | "ruby"
  | "go"
  | "rust"
  | "elixir"
  | "docker"
  | "image";

/** Deploy lifecycle statuses */
export type DeployStatus =
  | "created"
  | "build_in_progress"
  | "update_in_progress"
  | "live"
  | "deactivated"
  | "build_failed"
  | "update_failed"
  | "canceled"
  | "pre_deploy_in_progress"
  | "pre_deploy_failed";

/** Service suspension states */
export type SuspendedStatus =
  | "not_suspended"
  | "suspended";

/** Auto-deploy configuration */
export type AutoDeploy = "yes" | "no";

/** Notification preferences */
export type NotifyOnFail = "default" | "notify" | "ignore";

/** Cursor-based pagination parameters */
export interface PaginationParams {
  cursor?: string;
  limit?: number;
}

/** Cursor wrapper returned by Render list endpoints */
export interface CursorItem<T> {
  cursor: string;
  [key: string]: T | string;
}

/** Render API error response */
export interface RenderApiErrorBody {
  id: string;
  message: string;
}

/** Typed error thrown by the Render client */
export class RenderApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "RenderApiError";
  }
}

/** ISO 8601 date-time string */
export type DateTimeString = string;

/** Render resource ID patterns (e.g. srv-xxx, dep-xxx, dpg-xxx) */
export type ServiceId = string;
export type DeployId = string;
export type PostgresId = string;
export type KeyValueId = string;
export type DiskId = string;
export type BlueprintId = string;
export type ProjectId = string;
export type EnvironmentId = string;
export type JobId = string;
export type CustomDomainId = string;
export type OwnerId = string;
export type UserId = string;
export type RegistryCredentialId = string;

/** Owner/workspace info attached to resources */
export interface Owner {
  id: OwnerId;
  name: string;
  email: string;
  type: "user" | "team";
}

/** Database plan tiers */
export type PostgresPlan =
  | "free"
  | "basic_256mb"
  | "basic_1gb"
  | "basic_4gb"
  | "pro_4gb"
  | "pro_8gb"
  | "pro_16gb"
  | "pro_32gb"
  | "pro_64gb"
  | "pro_128gb"
  | "pro_192gb"
  | "pro_256gb"
  | "pro_384gb"
  | "pro_512gb"
  | "accelerated_16gb"
  | "accelerated_32gb"
  | "accelerated_64gb"
  | "accelerated_128gb"
  | "accelerated_256gb"
  | "accelerated_384gb"
  | "accelerated_512gb"
  | "accelerated_768gb"
  | "accelerated_1024gb"
  | "starter"
  | "standard"
  | "pro"
  | "pro_plus";

/** Key Value (Redis) maxmemory eviction policies */
export type MaxmemoryPolicy =
  | "allkeys-lru"
  | "volatile-lru"
  | "allkeys-random"
  | "volatile-random"
  | "volatile-ttl"
  | "noeviction";

/** Deploy trigger mode */
export type DeployTrigger = "commit" | "checksPass" | "off";

/** Route/redirect types for static sites */
export type RouteType = "redirect" | "rewrite";

/** Job execution statuses */
export type JobStatus =
  | "pending"
  | "running"
  | "succeeded"
  | "failed"
  | "canceled";

/** Domain verification status */
export type DomainVerificationStatus = "verified" | "unverified";

/** Domain type */
export type DomainType = "apex" | "subdomain";

/** Clear cache option for deploys */
export type ClearCache = "clear" | "do_not_clear";
