/** The complete TypeScript type definitions for the `render` client, served as an MCP resource */
export const RENDER_TYPE_DEFINITIONS = `
/**
 * Render.com API Client — TypeScript Type Definitions
 * Available as \`render\` in the execute_typescript sandbox.
 * Use console.log() to output results. Top-level await is supported.
 */

// ─── Enums ──────────────────────────────────────────────────

type ServiceType = "web_service" | "static_site" | "private_service" | "background_worker" | "cron_job";
type Region = "oregon" | "ohio" | "virginia" | "frankfurt" | "singapore";
type Plan = "free" | "starter" | "standard" | "pro" | "pro_plus" | "pro_max" | "pro_ultra";
type Runtime = "node" | "python" | "ruby" | "go" | "rust" | "elixir" | "docker" | "image";
type DeployStatus = "created" | "build_in_progress" | "update_in_progress" | "live" | "deactivated" | "build_failed" | "update_failed" | "canceled" | "pre_deploy_in_progress" | "pre_deploy_failed";
type SuspendedStatus = "not_suspended" | "suspended";
type AutoDeploy = "yes" | "no";
type ClearCache = "clear" | "do_not_clear";
type JobStatus = "pending" | "running" | "succeeded" | "failed" | "canceled";
type DomainType = "apex" | "subdomain";
type DomainVerificationStatus = "verified" | "unverified";
type MetricPath = "cpu" | "memory" | "http_requests" | "http_latency" | "bandwidth" | "disk_usage" | "disk_capacity" | "active_connections" | "replication_lag";
type LogLevel = "debug" | "info" | "warn" | "error" | "critical";
type MaxmemoryPolicy = "allkeys-lru" | "volatile-lru" | "allkeys-random" | "volatile-random" | "volatile-ttl" | "noeviction";
type PostgresPlan = "free" | "basic_256mb" | "basic_1gb" | "basic_4gb" | "pro_4gb" | "pro_8gb" | "pro_16gb" | "pro_32gb" | "pro_64gb" | "pro_128gb" | "pro_192gb" | "pro_256gb" | "pro_384gb" | "pro_512gb" | "starter" | "standard" | "pro" | "pro_plus";

// ─── Core Types ─────────────────────────────────────────────

interface Service {
  id: string;
  name: string;
  type: ServiceType;
  ownerId: string;
  repo: string;
  branch: string;
  autoDeploy: AutoDeploy;
  slug: string;
  suspended: SuspendedStatus;
  serviceDetails: {
    buildCommand: string;
    startCommand: string;
    plan: Plan;
    region: Region;
    runtime: Runtime;
    numInstances: number;
    url: string;
    healthCheckPath: string;
    schedule: string; // cron expression for cron_job type
    disk: { id: string; name: string; mountPath: string; sizeGB: number } | null;
    autoscaling: { enabled: boolean; min: number; max: number } | null;
  };
  createdAt: string;
  updatedAt: string;
  dashboardUrl: string;
}

interface Deploy {
  id: string;
  commit: { id: string; message: string; createdAt: string } | null;
  status: DeployStatus;
  trigger: { type: string };
  finishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface Postgres {
  id: string;
  name: string;
  databaseName: string;
  databaseUser: string;
  plan: PostgresPlan;
  region: Region;
  status: "creating" | "available" | "unavailable" | "suspended" | "restoring";
  version: string;
  ownerId: string;
  diskSizeGB: number;
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
  suspended: SuspendedStatus;
}

interface PostgresConnectionInfo {
  internalConnectionString: string;
  externalConnectionString: string;
  psqlCommand: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

interface KeyValue {
  id: string;
  name: string;
  plan: Plan;
  region: Region;
  status: "creating" | "available" | "unavailable" | "suspended";
  ownerId: string;
  maxmemoryPolicy: MaxmemoryPolicy;
  createdAt: string;
  updatedAt: string;
}

interface KeyValueConnectionInfo {
  internalConnectionString: string;
  externalConnectionString: string;
  redisCLICommand: string;
}

interface Disk {
  id: string;
  name: string;
  mountPath: string;
  sizeGB: number;
  serviceId: string;
  createdAt: string;
}

interface DiskSnapshot {
  id: string;
  createdAt: string;
  sizeBytes: number;
}

interface Blueprint {
  id: string;
  name: string;
  status: "connected" | "disconnected";
  repo: string;
  branch: string;
  autoDeploy: boolean;
  ownerId: string;
  createdAt: string;
}

interface BlueprintSync {
  id: string;
  status: "created" | "in_progress" | "successful" | "failed" | "canceled";
  commitId: string;
  createdAt: string;
}

interface BlueprintValidation {
  valid: boolean;
  errors: string[];
  warnings: string[];
  previews: Array<{ name: string; type: string; action: "create" | "update" | "delete" | "no_change" }>;
}

interface Project {
  id: string;
  name: string;
  ownerId: string;
  createdAt: string;
}

interface Environment {
  id: string;
  name: string;
  projectId: string;
  protectedStatus: "protected" | "unprotected";
  createdAt: string;
}

interface CustomDomain {
  id: string;
  name: string;
  domainType: DomainType;
  verificationStatus: DomainVerificationStatus;
  serviceId: string;
  createdAt: string;
}

interface DomainVerification {
  id: string;
  name: string;
  verificationStatus: DomainVerificationStatus;
  dnsRecords: Array<{ type: string; name: string; value: string }>;
}

interface EnvVar { key: string; value: string; }
interface SecretFile { name: string; contents: string; }

interface Job {
  id: string;
  serviceId: string;
  startCommand: string;
  status: JobStatus;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
}

interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
  host: string;
  instance: string;
}

interface MetricResult {
  metric: MetricPath;
  instance: string;
  labels: Record<string, string>;
  dataPoints: Array<{ timestamp: string; value: number }>;
}

interface NotificationSettings {
  ownerId: string;
  notificationsToSend: "none" | "failure" | "all";
  previewNotificationsEnabled: boolean;
  emailEnabled: boolean;
}

interface Webhook {
  id: string;
  url: string;
  ownerId: string;
  enabled: boolean;
  createdAt: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  twoFactorAuthEnabled: boolean;
  createdAt: string;
}

interface Workspace {
  id: string;
  name: string;
  email: string;
  type: "user" | "team";
  createdAt: string;
}

interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member";
}

interface AuditLogEntry {
  id: string;
  action: string;
  actorId: string;
  actorName: string;
  resourceType: string;
  resourceId: string;
  details: Record<string, unknown>;
  createdAt: string;
}

interface RegistryCredential {
  id: string;
  name: string;
  username: string;
  registry: "DOCKER" | "GITHUB" | "GITLAB";
  ownerId: string;
  createdAt: string;
}

// ─── The \`render\` Client ─────────────────────────────────────

declare const render: {
  services: {
    /** List all services, optionally filtered */
    list(params?: { name?: string[]; type?: ServiceType[]; region?: Region[]; suspended?: SuspendedStatus[]; ownerId?: string[] }): Promise<Service[]>;
    /** Get a service by ID */
    get(serviceId: string): Promise<Service>;
    /** Create a new service */
    create(params: { name: string; type: ServiceType; ownerId: string; repo?: string; autoDeploy?: AutoDeploy; branch?: string; image?: { ownerId: string; imagePath: string }; buildCommand?: string; startCommand?: string; plan?: Plan; region?: Region; runtime?: Runtime; numInstances?: number; envVars?: Array<{ key: string; value?: string; generateValue?: boolean }>; healthCheckPath?: string; dockerCommand?: string; dockerfilePath?: string; schedule?: string; disk?: { name: string; mountPath: string; sizeGB?: number } }): Promise<Service>;
    /** Update a service */
    update(serviceId: string, params: { name?: string; autoDeploy?: AutoDeploy; branch?: string; buildCommand?: string; startCommand?: string; plan?: Plan; runtime?: Runtime; numInstances?: number; healthCheckPath?: string; schedule?: string }): Promise<Service>;
    /** Delete a service permanently */
    delete(serviceId: string): Promise<void>;
    /** Suspend a running service */
    suspend(serviceId: string): Promise<void>;
    /** Resume a suspended service */
    resume(serviceId: string): Promise<void>;
    /** Restart a service */
    restart(serviceId: string): Promise<void>;
    /** Scale instance count */
    scale(serviceId: string, params: { numInstances: number }): Promise<void>;
    /** Configure autoscaling */
    updateAutoscaling(serviceId: string, params: { enabled: boolean; min: number; max: number; criteria: { cpu?: { enabled: boolean; percentage: number }; memory?: { enabled: boolean; percentage: number } } }): Promise<void>;
    /** Remove autoscaling */
    deleteAutoscaling(serviceId: string): Promise<void>;
    /** List running instances */
    listInstances(serviceId: string): Promise<Array<{ instanceId: string; serviceId: string; createdAt: string }>>;
    /** List service events */
    events(serviceId: string): Promise<unknown[]>;
  };

  deploys: {
    /** List deploys for a service */
    list(serviceId: string, params?: { startTime?: string; endTime?: string }): Promise<Deploy[]>;
    /** Get a specific deploy */
    get(serviceId: string, deployId: string): Promise<Deploy>;
    /** Trigger a new deploy */
    trigger(serviceId: string, params?: { clearCache?: ClearCache; commitId?: string; imageUrl?: string }): Promise<Deploy>;
    /** Cancel an in-progress deploy */
    cancel(serviceId: string, deployId: string): Promise<void>;
    /** Roll back to a previous deploy */
    rollback(serviceId: string, params: { deployId: string }): Promise<Deploy>;
  };

  postgres: {
    /** List all Postgres databases */
    list(params?: { name?: string[]; region?: Region[]; ownerId?: string[] }): Promise<Postgres[]>;
    /** Get a Postgres database */
    get(postgresId: string): Promise<Postgres>;
    /** Create a new Postgres database */
    create(params: { name: string; ownerId: string; plan: PostgresPlan; region?: Region; version?: string; databaseName?: string; databaseUser?: string; diskSizeGB?: number }): Promise<Postgres>;
    /** Update a Postgres database */
    update(postgresId: string, params: { plan?: PostgresPlan }): Promise<Postgres>;
    /** Delete a Postgres database */
    delete(postgresId: string): Promise<void>;
    /** Get connection strings and credentials */
    connectionInfo(postgresId: string): Promise<PostgresConnectionInfo>;
    /** Suspend a database */
    suspend(postgresId: string): Promise<void>;
    /** Resume a suspended database */
    resume(postgresId: string): Promise<void>;
    /** Restart a database */
    restart(postgresId: string): Promise<void>;
    /** Point-in-time recovery */
    recover(postgresId: string, params: { targetId: string; recoveryTimeUTC: string }): Promise<void>;
  };

  keyValue: {
    /** List all Key Value (Redis) stores */
    list(params?: { name?: string[]; region?: Region[]; ownerId?: string[] }): Promise<KeyValue[]>;
    /** Get a Key Value store */
    get(keyValueId: string): Promise<KeyValue>;
    /** Create a new Key Value store */
    create(params: { name: string; ownerId: string; plan: Plan; region?: Region; maxmemoryPolicy?: MaxmemoryPolicy }): Promise<KeyValue>;
    /** Update a Key Value store */
    update(keyValueId: string, params: { plan?: Plan; maxmemoryPolicy?: MaxmemoryPolicy }): Promise<KeyValue>;
    /** Delete a Key Value store */
    delete(keyValueId: string): Promise<void>;
    /** Get connection strings */
    connectionInfo(keyValueId: string): Promise<KeyValueConnectionInfo>;
    /** Suspend */
    suspend(keyValueId: string): Promise<void>;
    /** Resume */
    resume(keyValueId: string): Promise<void>;
  };

  disks: {
    list(params?: { serviceId?: string[] }): Promise<Disk[]>;
    get(diskId: string): Promise<Disk>;
    create(params: { serviceId: string; name: string; mountPath: string; sizeGB?: number }): Promise<Disk>;
    update(diskId: string, params: { name?: string; mountPath?: string; sizeGB?: number }): Promise<Disk>;
    delete(diskId: string): Promise<void>;
    listSnapshots(diskId: string): Promise<DiskSnapshot[]>;
    restoreSnapshot(diskId: string, params: { snapshotId: string }): Promise<void>;
  };

  blueprints: {
    list(params?: { name?: string[]; ownerId?: string[] }): Promise<Blueprint[]>;
    get(blueprintId: string): Promise<Blueprint>;
    update(blueprintId: string, params: { autoDeploy?: boolean; branch?: string }): Promise<Blueprint>;
    delete(blueprintId: string): Promise<void>;
    /** Validate a render.yaml blueprint */
    validate(yaml: string): Promise<BlueprintValidation>;
    listSyncs(blueprintId: string): Promise<BlueprintSync[]>;
  };

  projects: {
    list(params?: { ownerId?: string[]; name?: string[] }): Promise<Project[]>;
    get(projectId: string): Promise<Project>;
    create(params: { name: string; ownerId: string }): Promise<Project>;
    update(projectId: string, params: { name?: string }): Promise<Project>;
    delete(projectId: string): Promise<void>;
    listEnvironments(projectId: string): Promise<Environment[]>;
    getEnvironment(projectId: string, environmentId: string): Promise<Environment>;
    createEnvironment(projectId: string, params: { name: string; protectedStatus?: "protected" | "unprotected" }): Promise<Environment>;
    updateEnvironment(projectId: string, environmentId: string, params: { name?: string; protectedStatus?: "protected" | "unprotected" }): Promise<Environment>;
    deleteEnvironment(projectId: string, environmentId: string): Promise<void>;
  };

  customDomains: {
    list(serviceId: string): Promise<CustomDomain[]>;
    get(serviceId: string, domainIdOrName: string): Promise<CustomDomain>;
    add(serviceId: string, params: { name: string }): Promise<CustomDomain>;
    delete(serviceId: string, domainIdOrName: string): Promise<void>;
    verify(serviceId: string, domainIdOrName: string): Promise<DomainVerification>;
  };

  envVars: {
    /** List all env vars for a service */
    list(serviceId: string): Promise<EnvVar[]>;
    /** Get a single env var */
    get(serviceId: string, key: string): Promise<EnvVar>;
    /** Replace ALL env vars for a service */
    update(serviceId: string, envVars: Array<{ key: string; value?: string; generateValue?: boolean }>): Promise<EnvVar[]>;
    /** Set a single env var */
    set(serviceId: string, key: string, value: string): Promise<EnvVar>;
    /** Delete a single env var */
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
    /** List one-off jobs */
    list(serviceId: string, params?: { status?: JobStatus[] }): Promise<Job[]>;
    get(serviceId: string, jobId: string): Promise<Job>;
    /** Create and run a one-off job */
    create(serviceId: string, params: { startCommand: string; planId?: string }): Promise<Job>;
    cancel(serviceId: string, jobId: string): Promise<void>;
  };

  cronJobs: {
    /** Trigger a cron job run manually */
    trigger(cronJobId: string): Promise<void>;
    /** Cancel a running cron job */
    cancel(cronJobId: string): Promise<void>;
  };

  logs: {
    /** Query service logs */
    query(serviceId: string, params?: { host?: string; instance?: string; level?: LogLevel[]; text?: string; startTime?: string; endTime?: string; limit?: number; direction?: "forward" | "backward" }): Promise<LogEntry[]>;
  };

  metrics: {
    /** Get service metrics */
    get(serviceId: string, metric: MetricPath, params: { startTime: string; endTime: string; step?: number; instance?: string }): Promise<MetricResult>;
  };

  notifications: {
    getSettings(ownerId: string): Promise<NotificationSettings>;
    updateSettings(ownerId: string, params: { notificationsToSend?: "none" | "failure" | "all"; previewNotificationsEnabled?: boolean; emailEnabled?: boolean }): Promise<NotificationSettings>;
    getOverride(serviceId: string): Promise<{ serviceId: string; notificationsToSend: string }>;
    updateOverride(serviceId: string, params: { notificationsToSend?: "none" | "failure" | "all" }): Promise<{ serviceId: string }>;
    listOverrides(): Promise<Array<{ serviceId: string; notificationsToSend: string }>>;
  };

  webhooks: {
    list(): Promise<Webhook[]>;
    get(webhookId: string): Promise<Webhook>;
    create(params: { url: string; ownerId: string; secret?: string }): Promise<Webhook>;
    update(webhookId: string, params: { url?: string; secret?: string; enabled?: boolean }): Promise<Webhook>;
    delete(webhookId: string): Promise<void>;
  };

  users: {
    /** Get the authenticated user */
    get(): Promise<User>;
  };

  workspaces: {
    list(): Promise<Workspace[]>;
    get(ownerId: string): Promise<Workspace>;
    listMembers(ownerId: string): Promise<WorkspaceMember[]>;
    updateMemberRole(ownerId: string, userId: string, params: { role: "owner" | "admin" | "member" }): Promise<WorkspaceMember>;
    removeMember(ownerId: string, userId: string): Promise<void>;
  };

  auditLogs: {
    listWorkspace(ownerId: string, params?: { actorId?: string; resourceType?: string; action?: string; startTime?: string; endTime?: string }): Promise<AuditLogEntry[]>;
    listOrganization(orgId: string, params?: { actorId?: string; resourceType?: string; action?: string; startTime?: string; endTime?: string }): Promise<AuditLogEntry[]>;
  };

  registryCredentials: {
    list(): Promise<RegistryCredential[]>;
    get(credentialId: string): Promise<RegistryCredential>;
    create(params: { name: string; ownerId: string; registry: "DOCKER" | "GITHUB" | "GITLAB"; username: string; authToken: string }): Promise<RegistryCredential>;
    update(credentialId: string, params: { name?: string; username?: string; authToken?: string }): Promise<RegistryCredential>;
    delete(credentialId: string): Promise<void>;
  };

  /** Low-level escape hatch for any Render API endpoint */
  request<T = unknown>(method: string, path: string, options?: { params?: Record<string, string | string[]>; body?: unknown }): Promise<T>;
};
`.trim();

/** Example code snippets for common operations */
export const RENDER_EXAMPLES = `
# Render API — Code Examples

## List all web services
\`\`\`typescript
const services = await render.services.list({ type: ['web_service'] });
for (const svc of services) {
  console.log(\`\${svc.name} (\${svc.id}) — \${svc.serviceDetails.plan} — \${svc.suspended}\`);
}
\`\`\`

## Deploy a service
\`\`\`typescript
const deploy = await render.deploys.trigger('srv-xxxxxxxxxxxxx', { clearCache: 'clear' });
console.log(\`Deploy \${deploy.id} started, status: \${deploy.status}\`);
\`\`\`

## Check deploy status
\`\`\`typescript
const deploys = await render.deploys.list('srv-xxxxxxxxxxxxx');
const latest = deploys[0];
console.log(\`Latest deploy: \${latest.id}, status: \${latest.status}, commit: \${latest.commit?.message}\`);
\`\`\`

## Roll back to a previous deploy
\`\`\`typescript
const deploys = await render.deploys.list('srv-xxxxxxxxxxxxx');
const previousLive = deploys.find(d => d.status === 'live' && d.id !== deploys[0].id);
if (previousLive) {
  const rollback = await render.deploys.rollback('srv-xxxxxxxxxxxxx', { deployId: previousLive.id });
  console.log(\`Rolled back to \${rollback.id}\`);
}
\`\`\`

## Scale a service
\`\`\`typescript
await render.services.scale('srv-xxxxxxxxxxxxx', { numInstances: 3 });
console.log('Scaled to 3 instances');
\`\`\`

## Get Postgres connection info
\`\`\`typescript
const dbs = await render.postgres.list();
for (const db of dbs) {
  const conn = await render.postgres.connectionInfo(db.id);
  console.log(\`\${db.name}: \${conn.externalConnectionString}\`);
}
\`\`\`

## Set environment variables
\`\`\`typescript
await render.envVars.set('srv-xxxxxxxxxxxxx', 'DATABASE_URL', 'postgres://...');
await render.envVars.set('srv-xxxxxxxxxxxxx', 'NODE_ENV', 'production');
const all = await render.envVars.list('srv-xxxxxxxxxxxxx');
console.log(all);
\`\`\`

## Add and verify a custom domain
\`\`\`typescript
const domain = await render.customDomains.add('srv-xxxxxxxxxxxxx', { name: 'app.example.com' });
console.log(\`Added domain: \${domain.name}, status: \${domain.verificationStatus}\`);
const verification = await render.customDomains.verify('srv-xxxxxxxxxxxxx', domain.name);
console.log('DNS records needed:', verification.dnsRecords);
\`\`\`

## Suspend all free-tier services
\`\`\`typescript
const services = await render.services.list();
const freeServices = services.filter(s => s.serviceDetails.plan === 'free' && s.suspended === 'not_suspended');
for (const svc of freeServices) {
  await render.services.suspend(svc.id);
  console.log(\`Suspended \${svc.name}\`);
}
\`\`\`

## Multi-step: find service, check recent deploys, get metrics
\`\`\`typescript
const services = await render.services.list({ name: ['my-api'] });
const svc = services[0];
if (!svc) { console.log('Service not found'); return; }

const deploys = await render.deploys.list(svc.id);
console.log(\`Service: \${svc.name} (\${svc.id})\`);
console.log(\`Latest deploy: \${deploys[0]?.status} at \${deploys[0]?.createdAt}\`);

const now = new Date();
const hourAgo = new Date(now.getTime() - 60 * 60 * 1000);
const cpu = await render.metrics.get(svc.id, 'cpu', {
  startTime: hourAgo.toISOString(),
  endTime: now.toISOString(),
});
const avgCpu = cpu.dataPoints.reduce((sum, p) => sum + p.value, 0) / (cpu.dataPoints.length || 1);
console.log(\`Average CPU (last hour): \${avgCpu.toFixed(2)}%\`);
\`\`\`

## Get the current user and workspaces
\`\`\`typescript
const user = await render.users.get();
console.log(\`Logged in as: \${user.name} (\${user.email})\`);
const workspaces = await render.workspaces.list();
for (const ws of workspaces) {
  console.log(\`  \${ws.name} (\${ws.type})\`);
}
\`\`\`
`.trim();
