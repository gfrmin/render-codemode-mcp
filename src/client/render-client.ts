import { createHttpClient, type HttpClient, type RequestOptions } from "./http.js";
import { paginateAll } from "./paginator.js";
import type {
  Service, ListServicesParams, CreateServiceParams, UpdateServiceParams,
  ScaleServiceParams, UpdateAutoscalingParams, ServiceInstance,
} from "../types/services.js";
import type {
  Deploy, ListDeploysParams, TriggerDeployParams, RollbackDeployParams,
} from "../types/deploys.js";
import type {
  Postgres, PostgresConnectionInfo, ListPostgresParams,
  CreatePostgresParams, UpdatePostgresParams, RecoverPostgresParams,
} from "../types/postgres.js";
import type {
  KeyValue, KeyValueConnectionInfo, ListKeyValueParams,
  CreateKeyValueParams, UpdateKeyValueParams,
} from "../types/key-value.js";
import type {
  Disk, DiskSnapshot, ListDisksParams, CreateDiskParams,
  UpdateDiskParams, RestoreSnapshotParams,
} from "../types/disks.js";
import type {
  Blueprint, BlueprintSync, BlueprintValidation,
  ListBlueprintsParams, UpdateBlueprintParams,
} from "../types/blueprints.js";
import type {
  Project, Environment, ListProjectsParams, CreateProjectParams,
  UpdateProjectParams, ListEnvironmentsParams, CreateEnvironmentParams,
  UpdateEnvironmentParams,
} from "../types/projects.js";
import type {
  CustomDomain, DomainVerification, ListCustomDomainsParams,
  AddCustomDomainParams,
} from "../types/custom-domains.js";
import type {
  EnvVar, SecretFile, UpdateEnvVarsParams,
} from "../types/env-vars.js";
import type {
  Job, ListJobsParams, CreateJobParams,
} from "../types/jobs.js";
import type {
  LogQueryParams, LogEntry, MetricQueryParams, MetricPath, MetricResult,
} from "../types/logs-metrics.js";
import type {
  NotificationSettings, NotificationOverride,
  UpdateNotificationSettingsParams, UpdateNotificationOverrideParams,
  Webhook, CreateWebhookParams, UpdateWebhookParams,
} from "../types/notifications.js";
import type {
  User, Workspace, WorkspaceMember, ListWorkspacesParams,
  UpdateMemberRoleParams, AuditLogEntry, ListAuditLogsParams,
  RegistryCredential, CreateRegistryCredentialParams, UpdateRegistryCredentialParams,
} from "../types/users.js";

/** Convert filter params to query string params */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toQueryParams = (params?: any): Record<string, string | string[] | undefined> | undefined => {
  if (!params) return undefined;
  const result: Record<string, string | string[] | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) result[key] = (value as unknown[]).map(String);
    else result[key] = String(value);
  }
  return result;
};

export interface RenderClientConfig {
  apiKey: string;
  baseUrl?: string;
}

/** The typed Render API client available inside the code-mode sandbox */
export interface RenderClient {
  services: {
    list(params?: ListServicesParams): Promise<Service[]>;
    get(serviceId: string): Promise<Service>;
    create(params: CreateServiceParams): Promise<Service>;
    update(serviceId: string, params: UpdateServiceParams): Promise<Service>;
    delete(serviceId: string): Promise<void>;
    suspend(serviceId: string): Promise<void>;
    resume(serviceId: string): Promise<void>;
    restart(serviceId: string): Promise<void>;
    scale(serviceId: string, params: ScaleServiceParams): Promise<void>;
    updateAutoscaling(serviceId: string, params: UpdateAutoscalingParams): Promise<void>;
    deleteAutoscaling(serviceId: string): Promise<void>;
    listInstances(serviceId: string): Promise<ServiceInstance[]>;
    events(serviceId: string): Promise<unknown[]>;
  };
  deploys: {
    list(serviceId: string, params?: ListDeploysParams): Promise<Deploy[]>;
    get(serviceId: string, deployId: string): Promise<Deploy>;
    trigger(serviceId: string, params?: TriggerDeployParams): Promise<Deploy>;
    cancel(serviceId: string, deployId: string): Promise<void>;
    rollback(serviceId: string, params: RollbackDeployParams): Promise<Deploy>;
  };
  postgres: {
    list(params?: ListPostgresParams): Promise<Postgres[]>;
    get(postgresId: string): Promise<Postgres>;
    create(params: CreatePostgresParams): Promise<Postgres>;
    update(postgresId: string, params: UpdatePostgresParams): Promise<Postgres>;
    delete(postgresId: string): Promise<void>;
    connectionInfo(postgresId: string): Promise<PostgresConnectionInfo>;
    suspend(postgresId: string): Promise<void>;
    resume(postgresId: string): Promise<void>;
    restart(postgresId: string): Promise<void>;
    recover(postgresId: string, params: RecoverPostgresParams): Promise<void>;
  };
  keyValue: {
    list(params?: ListKeyValueParams): Promise<KeyValue[]>;
    get(keyValueId: string): Promise<KeyValue>;
    create(params: CreateKeyValueParams): Promise<KeyValue>;
    update(keyValueId: string, params: UpdateKeyValueParams): Promise<KeyValue>;
    delete(keyValueId: string): Promise<void>;
    connectionInfo(keyValueId: string): Promise<KeyValueConnectionInfo>;
    suspend(keyValueId: string): Promise<void>;
    resume(keyValueId: string): Promise<void>;
  };
  disks: {
    list(params?: ListDisksParams): Promise<Disk[]>;
    get(diskId: string): Promise<Disk>;
    create(params: CreateDiskParams): Promise<Disk>;
    update(diskId: string, params: UpdateDiskParams): Promise<Disk>;
    delete(diskId: string): Promise<void>;
    listSnapshots(diskId: string): Promise<DiskSnapshot[]>;
    restoreSnapshot(diskId: string, params: RestoreSnapshotParams): Promise<void>;
  };
  blueprints: {
    list(params?: ListBlueprintsParams): Promise<Blueprint[]>;
    get(blueprintId: string): Promise<Blueprint>;
    update(blueprintId: string, params: UpdateBlueprintParams): Promise<Blueprint>;
    delete(blueprintId: string): Promise<void>;
    validate(yaml: string): Promise<BlueprintValidation>;
    listSyncs(blueprintId: string): Promise<BlueprintSync[]>;
  };
  projects: {
    list(params?: ListProjectsParams): Promise<Project[]>;
    get(projectId: string): Promise<Project>;
    create(params: CreateProjectParams): Promise<Project>;
    update(projectId: string, params: UpdateProjectParams): Promise<Project>;
    delete(projectId: string): Promise<void>;
    listEnvironments(projectId: string, params?: ListEnvironmentsParams): Promise<Environment[]>;
    getEnvironment(projectId: string, environmentId: string): Promise<Environment>;
    createEnvironment(projectId: string, params: CreateEnvironmentParams): Promise<Environment>;
    updateEnvironment(projectId: string, environmentId: string, params: UpdateEnvironmentParams): Promise<Environment>;
    deleteEnvironment(projectId: string, environmentId: string): Promise<void>;
  };
  customDomains: {
    list(serviceId: string, params?: ListCustomDomainsParams): Promise<CustomDomain[]>;
    get(serviceId: string, domainIdOrName: string): Promise<CustomDomain>;
    add(serviceId: string, params: AddCustomDomainParams): Promise<CustomDomain>;
    delete(serviceId: string, domainIdOrName: string): Promise<void>;
    verify(serviceId: string, domainIdOrName: string): Promise<DomainVerification>;
  };
  envVars: {
    list(serviceId: string): Promise<EnvVar[]>;
    get(serviceId: string, key: string): Promise<EnvVar>;
    update(serviceId: string, envVars: UpdateEnvVarsParams): Promise<EnvVar[]>;
    set(serviceId: string, key: string, value: string): Promise<EnvVar>;
    delete(serviceId: string, key: string): Promise<void>;
  };
  secretFiles: {
    list(serviceId: string): Promise<SecretFile[]>;
    get(serviceId: string, fileName: string): Promise<SecretFile>;
    update(serviceId: string, files: SecretFile[]): Promise<SecretFile[]>;
    set(serviceId: string, fileName: string, contents: string): Promise<SecretFile>;
    delete(serviceId: string, fileName: string): Promise<void>;
  };
  jobs: {
    list(serviceId: string, params?: ListJobsParams): Promise<Job[]>;
    get(serviceId: string, jobId: string): Promise<Job>;
    create(serviceId: string, params: CreateJobParams): Promise<Job>;
    cancel(serviceId: string, jobId: string): Promise<void>;
  };
  cronJobs: {
    trigger(cronJobId: string): Promise<void>;
    cancel(cronJobId: string): Promise<void>;
  };
  logs: {
    query(serviceId: string, params?: LogQueryParams): Promise<LogEntry[]>;
  };
  metrics: {
    get(serviceId: string, metric: MetricPath, params: MetricQueryParams): Promise<MetricResult>;
  };
  notifications: {
    getSettings(ownerId: string): Promise<NotificationSettings>;
    updateSettings(ownerId: string, params: UpdateNotificationSettingsParams): Promise<NotificationSettings>;
    getOverride(serviceId: string): Promise<NotificationOverride>;
    updateOverride(serviceId: string, params: UpdateNotificationOverrideParams): Promise<NotificationOverride>;
    listOverrides(): Promise<NotificationOverride[]>;
  };
  webhooks: {
    list(): Promise<Webhook[]>;
    get(webhookId: string): Promise<Webhook>;
    create(params: CreateWebhookParams): Promise<Webhook>;
    update(webhookId: string, params: UpdateWebhookParams): Promise<Webhook>;
    delete(webhookId: string): Promise<void>;
  };
  users: {
    get(): Promise<User>;
  };
  workspaces: {
    list(params?: ListWorkspacesParams): Promise<Workspace[]>;
    get(ownerId: string): Promise<Workspace>;
    listMembers(ownerId: string): Promise<WorkspaceMember[]>;
    updateMemberRole(ownerId: string, userId: string, params: UpdateMemberRoleParams): Promise<WorkspaceMember>;
    removeMember(ownerId: string, userId: string): Promise<void>;
  };
  auditLogs: {
    listWorkspace(ownerId: string, params?: ListAuditLogsParams): Promise<AuditLogEntry[]>;
    listOrganization(orgId: string, params?: ListAuditLogsParams): Promise<AuditLogEntry[]>;
  };
  registryCredentials: {
    list(): Promise<RegistryCredential[]>;
    get(credentialId: string): Promise<RegistryCredential>;
    create(params: CreateRegistryCredentialParams): Promise<RegistryCredential>;
    update(credentialId: string, params: UpdateRegistryCredentialParams): Promise<RegistryCredential>;
    delete(credentialId: string): Promise<void>;
  };
  /** Low-level escape hatch for any Render API endpoint */
  request<T = unknown>(method: string, path: string, options?: RequestOptions): Promise<T>;
}

/** Create a fully typed Render API client */
export const createRenderClient = (config: RenderClientConfig): RenderClient => {
  const http = createHttpClient({ apiKey: config.apiKey, baseUrl: config.baseUrl });
  const qp = toQueryParams;

  const services = {
    list: (params?: ListServicesParams) =>
      paginateAll<Service>(http, "GET", "/services", { params: qp(params) }, "service"),
    get: (serviceId: string) =>
      http.request<Service>("GET", `/services/${serviceId}`),
    create: (params: CreateServiceParams) =>
      http.request<Service>("POST", "/services", { body: params }),
    update: (serviceId: string, params: UpdateServiceParams) =>
      http.request<Service>("PATCH", `/services/${serviceId}`, { body: params }),
    delete: (serviceId: string) =>
      http.request<void>("DELETE", `/services/${serviceId}`),
    suspend: (serviceId: string) =>
      http.request<void>("POST", `/services/${serviceId}/suspend`),
    resume: (serviceId: string) =>
      http.request<void>("POST", `/services/${serviceId}/resume`),
    restart: (serviceId: string) =>
      http.request<void>("POST", `/services/${serviceId}/restart`),
    scale: (serviceId: string, params: ScaleServiceParams) =>
      http.request<void>("POST", `/services/${serviceId}/scale`, { body: params }),
    updateAutoscaling: (serviceId: string, params: UpdateAutoscalingParams) =>
      http.request<void>("PUT", `/services/${serviceId}/autoscaling`, { body: params }),
    deleteAutoscaling: (serviceId: string) =>
      http.request<void>("DELETE", `/services/${serviceId}/autoscaling`),
    listInstances: (serviceId: string) =>
      paginateAll<ServiceInstance>(http, "GET", `/services/${serviceId}/instances`, {}, "instance"),
    events: (serviceId: string) =>
      paginateAll<unknown>(http, "GET", `/services/${serviceId}/events`, {}, "event"),
  };

  const deploys = {
    list: (serviceId: string, params?: ListDeploysParams) =>
      paginateAll<Deploy>(http, "GET", `/services/${serviceId}/deploys`, { params: qp(params) }, "deploy"),
    get: (serviceId: string, deployId: string) =>
      http.request<Deploy>("GET", `/services/${serviceId}/deploys/${deployId}`),
    trigger: (serviceId: string, params?: TriggerDeployParams) =>
      http.request<Deploy>("POST", `/services/${serviceId}/deploys`, { body: params ?? {} }),
    cancel: (serviceId: string, deployId: string) =>
      http.request<void>("POST", `/services/${serviceId}/deploys/${deployId}/cancel`),
    rollback: (serviceId: string, params: RollbackDeployParams) =>
      http.request<Deploy>("POST", `/services/${serviceId}/rollback`, { body: params }),
  };

  const postgres = {
    list: (params?: ListPostgresParams) =>
      paginateAll<Postgres>(http, "GET", "/postgres", { params: qp(params) }, "postgres"),
    get: (postgresId: string) =>
      http.request<Postgres>("GET", `/postgres/${postgresId}`),
    create: (params: CreatePostgresParams) =>
      http.request<Postgres>("POST", "/postgres", { body: params }),
    update: (postgresId: string, params: UpdatePostgresParams) =>
      http.request<Postgres>("PATCH", `/postgres/${postgresId}`, { body: params }),
    delete: (postgresId: string) =>
      http.request<void>("DELETE", `/postgres/${postgresId}`),
    connectionInfo: (postgresId: string) =>
      http.request<PostgresConnectionInfo>("GET", `/postgres/${postgresId}/connection-info`),
    suspend: (postgresId: string) =>
      http.request<void>("POST", `/postgres/${postgresId}/suspend`),
    resume: (postgresId: string) =>
      http.request<void>("POST", `/postgres/${postgresId}/resume`),
    restart: (postgresId: string) =>
      http.request<void>("POST", `/postgres/${postgresId}/restart`),
    recover: (postgresId: string, params: RecoverPostgresParams) =>
      http.request<void>("POST", `/postgres/${postgresId}/recover`, { body: params }),
  };

  const keyValue = {
    list: (params?: ListKeyValueParams) =>
      paginateAll<KeyValue>(http, "GET", "/key-value", { params: qp(params) }, "keyValue"),
    get: (keyValueId: string) =>
      http.request<KeyValue>("GET", `/key-value/${keyValueId}`),
    create: (params: CreateKeyValueParams) =>
      http.request<KeyValue>("POST", "/key-value", { body: params }),
    update: (keyValueId: string, params: UpdateKeyValueParams) =>
      http.request<KeyValue>("PATCH", `/key-value/${keyValueId}`, { body: params }),
    delete: (keyValueId: string) =>
      http.request<void>("DELETE", `/key-value/${keyValueId}`),
    connectionInfo: (keyValueId: string) =>
      http.request<KeyValueConnectionInfo>("GET", `/key-value/${keyValueId}/connection-info`),
    suspend: (keyValueId: string) =>
      http.request<void>("POST", `/key-value/${keyValueId}/suspend`),
    resume: (keyValueId: string) =>
      http.request<void>("POST", `/key-value/${keyValueId}/resume`),
  };

  const disks = {
    list: (params?: ListDisksParams) =>
      paginateAll<Disk>(http, "GET", "/disks", { params: qp(params) }, "disk"),
    get: (diskId: string) =>
      http.request<Disk>("GET", `/disks/${diskId}`),
    create: (params: CreateDiskParams) =>
      http.request<Disk>("POST", "/disks", { body: params }),
    update: (diskId: string, params: UpdateDiskParams) =>
      http.request<Disk>("PATCH", `/disks/${diskId}`, { body: params }),
    delete: (diskId: string) =>
      http.request<void>("DELETE", `/disks/${diskId}`),
    listSnapshots: (diskId: string) =>
      paginateAll<DiskSnapshot>(http, "GET", `/disks/${diskId}/snapshots`, {}, "snapshot"),
    restoreSnapshot: (diskId: string, params: RestoreSnapshotParams) =>
      http.request<void>("POST", `/disks/${diskId}/snapshots/restore`, { body: params }),
  };

  const blueprints = {
    list: (params?: ListBlueprintsParams) =>
      paginateAll<Blueprint>(http, "GET", "/blueprints", { params: qp(params) }, "blueprint"),
    get: (blueprintId: string) =>
      http.request<Blueprint>("GET", `/blueprints/${blueprintId}`),
    update: (blueprintId: string, params: UpdateBlueprintParams) =>
      http.request<Blueprint>("PATCH", `/blueprints/${blueprintId}`, { body: params }),
    delete: (blueprintId: string) =>
      http.request<void>("DELETE", `/blueprints/${blueprintId}`),
    validate: (yaml: string) =>
      http.request<BlueprintValidation>("POST", "/blueprints/validate", { body: { yaml } }),
    listSyncs: (blueprintId: string) =>
      paginateAll<BlueprintSync>(http, "GET", `/blueprints/${blueprintId}/syncs`, {}, "sync"),
  };

  const projects = {
    list: (params?: ListProjectsParams) =>
      paginateAll<Project>(http, "GET", "/projects", { params: qp(params) }, "project"),
    get: (projectId: string) =>
      http.request<Project>("GET", `/projects/${projectId}`),
    create: (params: CreateProjectParams) =>
      http.request<Project>("POST", "/projects", { body: params }),
    update: (projectId: string, params: UpdateProjectParams) =>
      http.request<Project>("PATCH", `/projects/${projectId}`, { body: params }),
    delete: (projectId: string) =>
      http.request<void>("DELETE", `/projects/${projectId}`),
    listEnvironments: (projectId: string, params?: ListEnvironmentsParams) =>
      paginateAll<Environment>(http, "GET", `/projects/${projectId}/environments`, { params: qp(params) }, "environment"),
    getEnvironment: (projectId: string, environmentId: string) =>
      http.request<Environment>("GET", `/projects/${projectId}/environments/${environmentId}`),
    createEnvironment: (projectId: string, params: CreateEnvironmentParams) =>
      http.request<Environment>("POST", `/projects/${projectId}/environments`, { body: params }),
    updateEnvironment: (projectId: string, environmentId: string, params: UpdateEnvironmentParams) =>
      http.request<Environment>("PATCH", `/projects/${projectId}/environments/${environmentId}`, { body: params }),
    deleteEnvironment: (projectId: string, environmentId: string) =>
      http.request<void>("DELETE", `/projects/${projectId}/environments/${environmentId}`),
  };

  const customDomains = {
    list: (serviceId: string, params?: ListCustomDomainsParams) =>
      paginateAll<CustomDomain>(http, "GET", `/services/${serviceId}/custom-domains`, { params: qp(params) }, "customDomain"),
    get: (serviceId: string, domainIdOrName: string) =>
      http.request<CustomDomain>("GET", `/services/${serviceId}/custom-domains/${domainIdOrName}`),
    add: (serviceId: string, params: AddCustomDomainParams) =>
      http.request<CustomDomain>("POST", `/services/${serviceId}/custom-domains`, { body: params }),
    delete: (serviceId: string, domainIdOrName: string) =>
      http.request<void>("DELETE", `/services/${serviceId}/custom-domains/${domainIdOrName}`),
    verify: (serviceId: string, domainIdOrName: string) =>
      http.request<DomainVerification>("POST", `/services/${serviceId}/custom-domains/${domainIdOrName}/verify`),
  };

  const envVars = {
    list: (serviceId: string) =>
      http.request<EnvVar[]>("GET", `/services/${serviceId}/env-vars`),
    get: (serviceId: string, key: string) =>
      http.request<EnvVar>("GET", `/services/${serviceId}/env-vars/${key}`),
    update: (serviceId: string, vars: UpdateEnvVarsParams) =>
      http.request<EnvVar[]>("PUT", `/services/${serviceId}/env-vars`, { body: vars }),
    set: (serviceId: string, key: string, value: string) =>
      http.request<EnvVar>("PUT", `/services/${serviceId}/env-vars/${key}`, { body: { value } }),
    delete: (serviceId: string, key: string) =>
      http.request<void>("DELETE", `/services/${serviceId}/env-vars/${key}`),
  };

  const secretFilesNs = {
    list: (serviceId: string) =>
      http.request<SecretFile[]>("GET", `/services/${serviceId}/secret-files`),
    get: (serviceId: string, fileName: string) =>
      http.request<SecretFile>("GET", `/services/${serviceId}/secret-files/${fileName}`),
    update: (serviceId: string, files: SecretFile[]) =>
      http.request<SecretFile[]>("PUT", `/services/${serviceId}/secret-files`, { body: files }),
    set: (serviceId: string, fileName: string, contents: string) =>
      http.request<SecretFile>("PUT", `/services/${serviceId}/secret-files/${fileName}`, { body: { contents } }),
    delete: (serviceId: string, fileName: string) =>
      http.request<void>("DELETE", `/services/${serviceId}/secret-files/${fileName}`),
  };

  const jobs = {
    list: (serviceId: string, params?: ListJobsParams) =>
      paginateAll<Job>(http, "GET", `/services/${serviceId}/jobs`, { params: qp(params) }, "job"),
    get: (serviceId: string, jobId: string) =>
      http.request<Job>("GET", `/services/${serviceId}/jobs/${jobId}`),
    create: (serviceId: string, params: CreateJobParams) =>
      http.request<Job>("POST", `/services/${serviceId}/jobs`, { body: params }),
    cancel: (serviceId: string, jobId: string) =>
      http.request<void>("POST", `/services/${serviceId}/jobs/${jobId}/cancel`),
  };

  const cronJobs = {
    trigger: (cronJobId: string) =>
      http.request<void>("POST", `/cron-jobs/${cronJobId}/runs`),
    cancel: (cronJobId: string) =>
      http.request<void>("DELETE", `/cron-jobs/${cronJobId}/runs`),
  };

  const logs = {
    query: (serviceId: string, params?: LogQueryParams) =>
      http.request<LogEntry[]>("GET", `/services/${serviceId}/logs`, { params: qp(params) }),
  };

  const metricsNs = {
    get: (serviceId: string, metric: MetricPath, params: MetricQueryParams) =>
      http.request<MetricResult>("GET", `/services/${serviceId}/metrics/${metric}`, { params: qp(params) }),
  };

  const notifications = {
    getSettings: (ownerId: string) =>
      http.request<NotificationSettings>("GET", `/notification-settings/owners/${ownerId}`),
    updateSettings: (ownerId: string, params: UpdateNotificationSettingsParams) =>
      http.request<NotificationSettings>("PATCH", `/notification-settings/owners/${ownerId}`, { body: params }),
    getOverride: (serviceId: string) =>
      http.request<NotificationOverride>("GET", `/notification-settings/overrides/services/${serviceId}`),
    updateOverride: (serviceId: string, params: UpdateNotificationOverrideParams) =>
      http.request<NotificationOverride>("PATCH", `/notification-settings/overrides/services/${serviceId}`, { body: params }),
    listOverrides: () =>
      http.request<NotificationOverride[]>("GET", "/notification-settings/overrides"),
  };

  const webhooks = {
    list: () =>
      paginateAll<Webhook>(http, "GET", "/webhooks", {}, "webhook"),
    get: (webhookId: string) =>
      http.request<Webhook>("GET", `/webhooks/${webhookId}`),
    create: (params: CreateWebhookParams) =>
      http.request<Webhook>("POST", "/webhooks", { body: params }),
    update: (webhookId: string, params: UpdateWebhookParams) =>
      http.request<Webhook>("PATCH", `/webhooks/${webhookId}`, { body: params }),
    delete: (webhookId: string) =>
      http.request<void>("DELETE", `/webhooks/${webhookId}`),
  };

  const users = {
    get: () => http.request<User>("GET", "/users"),
  };

  const workspacesNs = {
    list: (params?: ListWorkspacesParams) =>
      paginateAll<Workspace>(http, "GET", "/owners", { params: qp(params) }, "owner"),
    get: (ownerId: string) =>
      http.request<Workspace>("GET", `/owners/${ownerId}`),
    listMembers: (ownerId: string) =>
      paginateAll<WorkspaceMember>(http, "GET", `/owners/${ownerId}/members`, {}, "member"),
    updateMemberRole: (ownerId: string, userId: string, params: UpdateMemberRoleParams) =>
      http.request<WorkspaceMember>("PATCH", `/owners/${ownerId}/members/${userId}`, { body: params }),
    removeMember: (ownerId: string, userId: string) =>
      http.request<void>("DELETE", `/owners/${ownerId}/members/${userId}`),
  };

  const auditLogs = {
    listWorkspace: (ownerId: string, params?: ListAuditLogsParams) =>
      paginateAll<AuditLogEntry>(http, "GET", `/owners/${ownerId}/audit-logs`, { params: qp(params) }, "auditLogEntry"),
    listOrganization: (orgId: string, params?: ListAuditLogsParams) =>
      paginateAll<AuditLogEntry>(http, "GET", `/organizations/${orgId}/audit-logs`, { params: qp(params) }, "auditLogEntry"),
  };

  const registryCredentials = {
    list: () =>
      paginateAll<RegistryCredential>(http, "GET", "/registrycredentials", {}, "registryCredential"),
    get: (credentialId: string) =>
      http.request<RegistryCredential>("GET", `/registrycredentials/${credentialId}`),
    create: (params: CreateRegistryCredentialParams) =>
      http.request<RegistryCredential>("POST", "/registrycredentials", { body: params }),
    update: (credentialId: string, params: UpdateRegistryCredentialParams) =>
      http.request<RegistryCredential>("PATCH", `/registrycredentials/${credentialId}`, { body: params }),
    delete: (credentialId: string) =>
      http.request<void>("DELETE", `/registrycredentials/${credentialId}`),
  };

  return {
    services,
    deploys,
    postgres,
    keyValue,
    disks,
    blueprints,
    projects,
    customDomains,
    envVars,
    secretFiles: secretFilesNs,
    jobs,
    cronJobs,
    logs,
    metrics: metricsNs,
    notifications,
    webhooks,
    users,
    workspaces: workspacesNs,
    auditLogs,
    registryCredentials,
    request: <T = unknown>(method: string, path: string, options?: RequestOptions) =>
      http.request<T>(method, path, options),
  };
};
