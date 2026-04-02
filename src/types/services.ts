import type {
  ServiceType,
  Region,
  Plan,
  Runtime,
  AutoDeploy,
  SuspendedStatus,
  NotifyOnFail,
  DateTimeString,
  ServiceId,
  OwnerId,
  PaginationParams,
} from "./common.js";

/** A Render service (web service, static site, worker, cron job, etc.) */
export interface Service {
  id: ServiceId;
  name: string;
  type: ServiceType;
  ownerId: OwnerId;
  repo: string;
  branch: string;
  autoDeploy: AutoDeploy;
  slug: string;
  suspended: SuspendedStatus;
  suspenders: string[];
  serviceDetails: ServiceDetails;
  rootDir: string;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
  notifyOnFail: NotifyOnFail;
  buildFilter: BuildFilter | null;
  imagePath: string;
  dashboardUrl: string;
}

/** Service-type-specific configuration */
export interface ServiceDetails {
  buildCommand: string;
  startCommand: string;
  preDeployCommand: string;
  plan: Plan;
  region: Region;
  runtime: Runtime;
  numInstances: number;
  envSpecificDetails: EnvSpecificDetails | null;
  url: string;
  openPorts: OpenPort[] | null;
  parentServer: ParentServer | null;
  publishPath: string;
  pullRequestPreviewsEnabled: AutoDeploy;
  healthCheckPath: string;
  disk: DiskRef | null;
  autoscaling: AutoscalingConfig | null;
  dockerCommand: string;
  dockerfilePath: string;
  dockerContext: string;
  registryCredentialId: string;
  schedule: string;
  maxShutdownDelaySeconds: number;
}

export interface EnvSpecificDetails {
  dockerCommand: string;
  dockerContext: string;
  dockerfilePath: string;
  buildCommand: string;
  startCommand: string;
  preDeployCommand: string;
}

export interface OpenPort {
  port: number;
  protocol: "TCP" | "UDP";
}

export interface ParentServer {
  id: ServiceId;
  name: string;
}

export interface DiskRef {
  id: string;
  name: string;
  mountPath: string;
  sizeGB: number;
}

export interface AutoscalingConfig {
  enabled: boolean;
  min: number;
  max: number;
  criteria: AutoscalingCriteria;
}

export interface AutoscalingCriteria {
  cpu: AutoscalingThreshold | null;
  memory: AutoscalingThreshold | null;
}

export interface AutoscalingThreshold {
  enabled: boolean;
  percentage: number;
}

export interface BuildFilter {
  paths: string[];
  ignoredPaths: string[];
}

/** Parameters for listing services */
export interface ListServicesParams extends PaginationParams {
  name?: string[];
  type?: ServiceType[];
  region?: Region[];
  suspended?: SuspendedStatus[];
  ownerId?: OwnerId[];
  createdBefore?: DateTimeString;
  createdAfter?: DateTimeString;
  updatedBefore?: DateTimeString;
  updatedAfter?: DateTimeString;
}

/** Parameters for creating a new service */
export interface CreateServiceParams {
  name: string;
  type: ServiceType;
  ownerId: OwnerId;
  repo?: string;
  autoDeploy?: AutoDeploy;
  branch?: string;
  image?: { ownerId: OwnerId; registryCredentialId?: string; imagePath: string };
  buildCommand?: string;
  startCommand?: string;
  preDeployCommand?: string;
  plan?: Plan;
  region?: Region;
  runtime?: Runtime;
  numInstances?: number;
  envVars?: Array<{ key: string; value?: string; generateValue?: boolean }>;
  secretFiles?: Array<{ name: string; contents: string }>;
  rootDir?: string;
  healthCheckPath?: string;
  dockerCommand?: string;
  dockerfilePath?: string;
  dockerContext?: string;
  schedule?: string;
  buildFilter?: BuildFilter;
  maxShutdownDelaySeconds?: number;
  disk?: { name: string; mountPath: string; sizeGB?: number };
  autoscaling?: {
    enabled: boolean;
    min: number;
    max: number;
    criteria: AutoscalingCriteria;
  };
}

/** Parameters for updating an existing service */
export interface UpdateServiceParams {
  name?: string;
  autoDeploy?: AutoDeploy;
  branch?: string;
  buildCommand?: string;
  startCommand?: string;
  preDeployCommand?: string;
  plan?: Plan;
  runtime?: Runtime;
  numInstances?: number;
  healthCheckPath?: string;
  dockerCommand?: string;
  dockerfilePath?: string;
  dockerContext?: string;
  schedule?: string;
  buildFilter?: BuildFilter | null;
  rootDir?: string;
  image?: { ownerId: OwnerId; registryCredentialId?: string; imagePath: string };
  serviceDetails?: Partial<ServiceDetails>;
  notifyOnFail?: NotifyOnFail;
  maxShutdownDelaySeconds?: number;
}

/** Scaling parameters */
export interface ScaleServiceParams {
  numInstances: number;
}

/** Autoscaling update parameters */
export interface UpdateAutoscalingParams {
  enabled: boolean;
  min: number;
  max: number;
  criteria: AutoscalingCriteria;
}

/** Service instance info */
export interface ServiceInstance {
  instanceId: string;
  serviceId: ServiceId;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}
