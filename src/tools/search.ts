import { z } from "zod";

export const searchToolName = "search_api";

export const searchToolDescription =
  "Search the Render API endpoint registry to discover available methods on the `render` client. Use this to find the right method before writing code.";

export const searchToolSchema = z.object({
  query: z.string().describe("Search query — keywords like 'deploy', 'postgres connection', 'scale', etc."),
});

export type SearchToolInput = z.infer<typeof searchToolSchema>;

interface EndpointDescriptor {
  method: string;
  path: string;
  summary: string;
  category: string;
  clientMethod: string;
  signature: string;
}

/** The complete Render API endpoint registry */
const ENDPOINTS: EndpointDescriptor[] = [
  // Services
  { method: "GET", path: "/services", summary: "List all services", category: "services", clientMethod: "render.services.list(params?)", signature: "list(params?: { name?, type?, region?, suspended?, ownerId?, createdBefore?, createdAfter? }): Promise<Service[]>" },
  { method: "GET", path: "/services/:id", summary: "Get a service by ID", category: "services", clientMethod: "render.services.get(serviceId)", signature: "get(serviceId: string): Promise<Service>" },
  { method: "POST", path: "/services", summary: "Create a new service (web, static, worker, cron, private)", category: "services", clientMethod: "render.services.create(params)", signature: "create(params: CreateServiceParams): Promise<Service>" },
  { method: "PATCH", path: "/services/:id", summary: "Update a service's configuration", category: "services", clientMethod: "render.services.update(serviceId, params)", signature: "update(serviceId: string, params: UpdateServiceParams): Promise<Service>" },
  { method: "DELETE", path: "/services/:id", summary: "Delete a service permanently", category: "services", clientMethod: "render.services.delete(serviceId)", signature: "delete(serviceId: string): Promise<void>" },
  { method: "POST", path: "/services/:id/suspend", summary: "Suspend a running service", category: "services", clientMethod: "render.services.suspend(serviceId)", signature: "suspend(serviceId: string): Promise<void>" },
  { method: "POST", path: "/services/:id/resume", summary: "Resume a suspended service", category: "services", clientMethod: "render.services.resume(serviceId)", signature: "resume(serviceId: string): Promise<void>" },
  { method: "POST", path: "/services/:id/restart", summary: "Restart a service", category: "services", clientMethod: "render.services.restart(serviceId)", signature: "restart(serviceId: string): Promise<void>" },
  { method: "POST", path: "/services/:id/scale", summary: "Scale instance count for a service", category: "services", clientMethod: "render.services.scale(serviceId, { numInstances })", signature: "scale(serviceId: string, params: { numInstances: number }): Promise<void>" },
  { method: "PUT", path: "/services/:id/autoscaling", summary: "Configure autoscaling for a service", category: "services", clientMethod: "render.services.updateAutoscaling(serviceId, params)", signature: "updateAutoscaling(serviceId: string, params: UpdateAutoscalingParams): Promise<void>" },
  { method: "DELETE", path: "/services/:id/autoscaling", summary: "Remove autoscaling configuration", category: "services", clientMethod: "render.services.deleteAutoscaling(serviceId)", signature: "deleteAutoscaling(serviceId: string): Promise<void>" },
  { method: "GET", path: "/services/:id/instances", summary: "List running instances of a service", category: "services", clientMethod: "render.services.listInstances(serviceId)", signature: "listInstances(serviceId: string): Promise<ServiceInstance[]>" },

  // Deploys
  { method: "GET", path: "/services/:id/deploys", summary: "List deploys for a service", category: "deploys", clientMethod: "render.deploys.list(serviceId, params?)", signature: "list(serviceId: string, params?: { startTime?, endTime? }): Promise<Deploy[]>" },
  { method: "GET", path: "/services/:id/deploys/:deployId", summary: "Get a specific deploy", category: "deploys", clientMethod: "render.deploys.get(serviceId, deployId)", signature: "get(serviceId: string, deployId: string): Promise<Deploy>" },
  { method: "POST", path: "/services/:id/deploys", summary: "Trigger a new deploy", category: "deploys", clientMethod: "render.deploys.trigger(serviceId, params?)", signature: "trigger(serviceId: string, params?: { clearCache?, commitId?, imageUrl? }): Promise<Deploy>" },
  { method: "POST", path: "/services/:id/deploys/:deployId/cancel", summary: "Cancel an in-progress deploy", category: "deploys", clientMethod: "render.deploys.cancel(serviceId, deployId)", signature: "cancel(serviceId: string, deployId: string): Promise<void>" },
  { method: "POST", path: "/services/:id/rollback", summary: "Roll back to a previous deploy", category: "deploys", clientMethod: "render.deploys.rollback(serviceId, { deployId })", signature: "rollback(serviceId: string, params: { deployId: string }): Promise<Deploy>" },

  // Postgres
  { method: "GET", path: "/postgres", summary: "List all Postgres databases", category: "postgres", clientMethod: "render.postgres.list(params?)", signature: "list(params?: ListPostgresParams): Promise<Postgres[]>" },
  { method: "GET", path: "/postgres/:id", summary: "Get a Postgres database", category: "postgres", clientMethod: "render.postgres.get(postgresId)", signature: "get(postgresId: string): Promise<Postgres>" },
  { method: "POST", path: "/postgres", summary: "Create a new Postgres database", category: "postgres", clientMethod: "render.postgres.create(params)", signature: "create(params: CreatePostgresParams): Promise<Postgres>" },
  { method: "PATCH", path: "/postgres/:id", summary: "Update a Postgres database", category: "postgres", clientMethod: "render.postgres.update(postgresId, params)", signature: "update(postgresId: string, params: UpdatePostgresParams): Promise<Postgres>" },
  { method: "DELETE", path: "/postgres/:id", summary: "Delete a Postgres database", category: "postgres", clientMethod: "render.postgres.delete(postgresId)", signature: "delete(postgresId: string): Promise<void>" },
  { method: "GET", path: "/postgres/:id/connection-info", summary: "Get Postgres connection strings and credentials", category: "postgres", clientMethod: "render.postgres.connectionInfo(postgresId)", signature: "connectionInfo(postgresId: string): Promise<PostgresConnectionInfo>" },
  { method: "POST", path: "/postgres/:id/suspend", summary: "Suspend a Postgres database", category: "postgres", clientMethod: "render.postgres.suspend(postgresId)", signature: "suspend(postgresId: string): Promise<void>" },
  { method: "POST", path: "/postgres/:id/resume", summary: "Resume a suspended Postgres database", category: "postgres", clientMethod: "render.postgres.resume(postgresId)", signature: "resume(postgresId: string): Promise<void>" },
  { method: "POST", path: "/postgres/:id/recover", summary: "Point-in-time recovery for Postgres", category: "postgres", clientMethod: "render.postgres.recover(postgresId, { targetId, recoveryTimeUTC })", signature: "recover(postgresId: string, params: RecoverPostgresParams): Promise<void>" },

  // Key Value
  { method: "GET", path: "/key-value", summary: "List all Key Value (Redis) stores", category: "key-value", clientMethod: "render.keyValue.list(params?)", signature: "list(params?: ListKeyValueParams): Promise<KeyValue[]>" },
  { method: "GET", path: "/key-value/:id", summary: "Get a Key Value store", category: "key-value", clientMethod: "render.keyValue.get(keyValueId)", signature: "get(keyValueId: string): Promise<KeyValue>" },
  { method: "POST", path: "/key-value", summary: "Create a new Key Value store", category: "key-value", clientMethod: "render.keyValue.create(params)", signature: "create(params: CreateKeyValueParams): Promise<KeyValue>" },
  { method: "DELETE", path: "/key-value/:id", summary: "Delete a Key Value store", category: "key-value", clientMethod: "render.keyValue.delete(keyValueId)", signature: "delete(keyValueId: string): Promise<void>" },
  { method: "GET", path: "/key-value/:id/connection-info", summary: "Get Key Value connection strings", category: "key-value", clientMethod: "render.keyValue.connectionInfo(keyValueId)", signature: "connectionInfo(keyValueId: string): Promise<KeyValueConnectionInfo>" },

  // Disks
  { method: "GET", path: "/disks", summary: "List persistent disks", category: "disks", clientMethod: "render.disks.list(params?)", signature: "list(params?: { serviceId? }): Promise<Disk[]>" },
  { method: "POST", path: "/disks", summary: "Create a persistent disk", category: "disks", clientMethod: "render.disks.create(params)", signature: "create(params: { serviceId, name, mountPath, sizeGB? }): Promise<Disk>" },
  { method: "GET", path: "/disks/:id/snapshots", summary: "List disk snapshots", category: "disks", clientMethod: "render.disks.listSnapshots(diskId)", signature: "listSnapshots(diskId: string): Promise<DiskSnapshot[]>" },
  { method: "POST", path: "/disks/:id/snapshots/restore", summary: "Restore a disk from snapshot", category: "disks", clientMethod: "render.disks.restoreSnapshot(diskId, { snapshotId })", signature: "restoreSnapshot(diskId: string, params: { snapshotId: string }): Promise<void>" },

  // Blueprints
  { method: "GET", path: "/blueprints", summary: "List blueprints (Infrastructure as Code)", category: "blueprints", clientMethod: "render.blueprints.list(params?)", signature: "list(params?: ListBlueprintsParams): Promise<Blueprint[]>" },
  { method: "GET", path: "/blueprints/:id", summary: "Get a blueprint", category: "blueprints", clientMethod: "render.blueprints.get(blueprintId)", signature: "get(blueprintId: string): Promise<Blueprint>" },
  { method: "POST", path: "/blueprints/validate", summary: "Validate a render.yaml blueprint", category: "blueprints", clientMethod: "render.blueprints.validate(yaml)", signature: "validate(yaml: string): Promise<BlueprintValidation>" },
  { method: "GET", path: "/blueprints/:id/syncs", summary: "List blueprint sync history", category: "blueprints", clientMethod: "render.blueprints.listSyncs(blueprintId)", signature: "listSyncs(blueprintId: string): Promise<BlueprintSync[]>" },

  // Projects & Environments
  { method: "GET", path: "/projects", summary: "List projects", category: "projects", clientMethod: "render.projects.list(params?)", signature: "list(params?: { ownerId?, name? }): Promise<Project[]>" },
  { method: "POST", path: "/projects", summary: "Create a project", category: "projects", clientMethod: "render.projects.create(params)", signature: "create(params: { name, ownerId }): Promise<Project>" },
  { method: "GET", path: "/projects/:id/environments", summary: "List environments in a project", category: "projects", clientMethod: "render.projects.listEnvironments(projectId)", signature: "listEnvironments(projectId: string): Promise<Environment[]>" },
  { method: "POST", path: "/projects/:id/environments", summary: "Create an environment in a project", category: "projects", clientMethod: "render.projects.createEnvironment(projectId, params)", signature: "createEnvironment(projectId: string, params: { name, protectedStatus? }): Promise<Environment>" },

  // Custom Domains
  { method: "GET", path: "/services/:id/custom-domains", summary: "List custom domains for a service", category: "custom-domains", clientMethod: "render.customDomains.list(serviceId)", signature: "list(serviceId: string): Promise<CustomDomain[]>" },
  { method: "POST", path: "/services/:id/custom-domains", summary: "Add a custom domain to a service", category: "custom-domains", clientMethod: "render.customDomains.add(serviceId, { name })", signature: "add(serviceId: string, params: { name: string }): Promise<CustomDomain>" },
  { method: "POST", path: "/services/:id/custom-domains/:name/verify", summary: "Verify DNS for a custom domain", category: "custom-domains", clientMethod: "render.customDomains.verify(serviceId, domainName)", signature: "verify(serviceId: string, domainIdOrName: string): Promise<DomainVerification>" },
  { method: "DELETE", path: "/services/:id/custom-domains/:name", summary: "Remove a custom domain", category: "custom-domains", clientMethod: "render.customDomains.delete(serviceId, domainName)", signature: "delete(serviceId: string, domainIdOrName: string): Promise<void>" },

  // Environment Variables
  { method: "GET", path: "/services/:id/env-vars", summary: "List environment variables for a service", category: "env-vars", clientMethod: "render.envVars.list(serviceId)", signature: "list(serviceId: string): Promise<EnvVar[]>" },
  { method: "PUT", path: "/services/:id/env-vars", summary: "Replace all environment variables", category: "env-vars", clientMethod: "render.envVars.update(serviceId, envVars)", signature: "update(serviceId: string, envVars: Array<{ key, value?, generateValue? }>): Promise<EnvVar[]>" },
  { method: "PUT", path: "/services/:id/env-vars/:key", summary: "Set a single environment variable", category: "env-vars", clientMethod: "render.envVars.set(serviceId, key, value)", signature: "set(serviceId: string, key: string, value: string): Promise<EnvVar>" },
  { method: "DELETE", path: "/services/:id/env-vars/:key", summary: "Delete an environment variable", category: "env-vars", clientMethod: "render.envVars.delete(serviceId, key)", signature: "delete(serviceId: string, key: string): Promise<void>" },

  // Secret Files
  { method: "GET", path: "/services/:id/secret-files", summary: "List secret files for a service", category: "secret-files", clientMethod: "render.secretFiles.list(serviceId)", signature: "list(serviceId: string): Promise<SecretFile[]>" },
  { method: "PUT", path: "/services/:id/secret-files", summary: "Replace all secret files", category: "secret-files", clientMethod: "render.secretFiles.update(serviceId, files)", signature: "update(serviceId: string, files: SecretFile[]): Promise<SecretFile[]>" },

  // Jobs
  { method: "GET", path: "/services/:id/jobs", summary: "List one-off jobs for a service", category: "jobs", clientMethod: "render.jobs.list(serviceId, params?)", signature: "list(serviceId: string, params?: { status? }): Promise<Job[]>" },
  { method: "POST", path: "/services/:id/jobs", summary: "Create and run a one-off job", category: "jobs", clientMethod: "render.jobs.create(serviceId, { startCommand })", signature: "create(serviceId: string, params: { startCommand, planId? }): Promise<Job>" },
  { method: "POST", path: "/services/:id/jobs/:jobId/cancel", summary: "Cancel a running job", category: "jobs", clientMethod: "render.jobs.cancel(serviceId, jobId)", signature: "cancel(serviceId: string, jobId: string): Promise<void>" },

  // Cron Jobs
  { method: "POST", path: "/cron-jobs/:id/runs", summary: "Trigger a cron job run manually", category: "cron-jobs", clientMethod: "render.cronJobs.trigger(cronJobId)", signature: "trigger(cronJobId: string): Promise<void>" },
  { method: "DELETE", path: "/cron-jobs/:id/runs", summary: "Cancel a running cron job", category: "cron-jobs", clientMethod: "render.cronJobs.cancel(cronJobId)", signature: "cancel(cronJobId: string): Promise<void>" },

  // Logs
  { method: "GET", path: "/services/:id/logs", summary: "Query service logs", category: "logs", clientMethod: "render.logs.query(serviceId, params?)", signature: "query(serviceId: string, params?: { host?, instance?, level?, text?, startTime?, endTime?, limit?, direction? }): Promise<LogEntry[]>" },

  // Metrics
  { method: "GET", path: "/services/:id/metrics/:metric", summary: "Get service metrics (cpu, memory, http_requests, http_latency, bandwidth, disk_usage, active_connections)", category: "metrics", clientMethod: "render.metrics.get(serviceId, metric, params)", signature: "get(serviceId: string, metric: MetricPath, params: { startTime, endTime, step?, instance? }): Promise<MetricResult>" },

  // Notifications
  { method: "GET", path: "/notification-settings/owners/:id", summary: "Get workspace notification settings", category: "notifications", clientMethod: "render.notifications.getSettings(ownerId)", signature: "getSettings(ownerId: string): Promise<NotificationSettings>" },
  { method: "PATCH", path: "/notification-settings/owners/:id", summary: "Update workspace notification settings", category: "notifications", clientMethod: "render.notifications.updateSettings(ownerId, params)", signature: "updateSettings(ownerId: string, params: UpdateNotificationSettingsParams): Promise<NotificationSettings>" },

  // Webhooks
  { method: "GET", path: "/webhooks", summary: "List webhooks", category: "webhooks", clientMethod: "render.webhooks.list()", signature: "list(): Promise<Webhook[]>" },
  { method: "POST", path: "/webhooks", summary: "Create a webhook", category: "webhooks", clientMethod: "render.webhooks.create(params)", signature: "create(params: { url, ownerId, secret? }): Promise<Webhook>" },

  // Users & Workspaces
  { method: "GET", path: "/users", summary: "Get the authenticated user", category: "users", clientMethod: "render.users.get()", signature: "get(): Promise<User>" },
  { method: "GET", path: "/owners", summary: "List workspaces (owners)", category: "workspaces", clientMethod: "render.workspaces.list()", signature: "list(): Promise<Workspace[]>" },
  { method: "GET", path: "/owners/:id", summary: "Get a workspace", category: "workspaces", clientMethod: "render.workspaces.get(ownerId)", signature: "get(ownerId: string): Promise<Workspace>" },
  { method: "GET", path: "/owners/:id/members", summary: "List workspace members", category: "workspaces", clientMethod: "render.workspaces.listMembers(ownerId)", signature: "listMembers(ownerId: string): Promise<WorkspaceMember[]>" },

  // Audit Logs
  { method: "GET", path: "/owners/:id/audit-logs", summary: "List workspace audit logs", category: "audit-logs", clientMethod: "render.auditLogs.listWorkspace(ownerId, params?)", signature: "listWorkspace(ownerId: string, params?: ListAuditLogsParams): Promise<AuditLogEntry[]>" },

  // Registry Credentials
  { method: "GET", path: "/registrycredentials", summary: "List registry credentials for private Docker images", category: "registry", clientMethod: "render.registryCredentials.list()", signature: "list(): Promise<RegistryCredential[]>" },
  { method: "POST", path: "/registrycredentials", summary: "Create a registry credential", category: "registry", clientMethod: "render.registryCredentials.create(params)", signature: "create(params: CreateRegistryCredentialParams): Promise<RegistryCredential>" },
];

/** Search the endpoint registry using case-insensitive keyword matching */
export const handleSearch = (input: SearchToolInput): string => {
  const terms = input.query.toLowerCase().split(/\s+/);

  const scored = ENDPOINTS.map((ep) => {
    const searchable = `${ep.method} ${ep.path} ${ep.summary} ${ep.category} ${ep.clientMethod}`.toLowerCase();
    const score = terms.reduce(
      (acc, term) => acc + (searchable.includes(term) ? 1 : 0),
      0,
    );
    return { ep, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 15);

  if (scored.length === 0) {
    return `No endpoints found matching "${input.query}". Try broader terms like: services, deploys, postgres, key-value, disks, blueprints, projects, domains, env-vars, jobs, cron, logs, metrics, webhooks, users, workspaces.`;
  }

  return scored
    .map(({ ep }) =>
      `${ep.method} ${ep.path}\n  ${ep.summary}\n  → ${ep.clientMethod}\n  ${ep.signature}`,
    )
    .join("\n\n");
};
