import type {
  OwnerId,
  UserId,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** The authenticated Render user */
export interface User {
  id: UserId;
  name: string;
  email: string;
  twoFactorAuthEnabled: boolean;
  createdAt: DateTimeString;
}

/** A Render workspace (owner) */
export interface Workspace {
  id: OwnerId;
  name: string;
  email: string;
  type: "user" | "team";
  createdAt: DateTimeString;
}

/** A member of a team workspace */
export interface WorkspaceMember {
  id: UserId;
  name: string;
  email: string;
  role: MemberRole;
}

export type MemberRole = "owner" | "admin" | "member";

export interface ListWorkspacesParams extends PaginationParams {}

export interface UpdateMemberRoleParams {
  role: MemberRole;
}

/** An audit log entry */
export interface AuditLogEntry {
  id: string;
  action: string;
  actorId: string;
  actorName: string;
  resourceType: string;
  resourceId: string;
  resourceName: string;
  details: Record<string, unknown>;
  createdAt: DateTimeString;
}

export interface ListAuditLogsParams extends PaginationParams {
  actorId?: string;
  resourceType?: string;
  action?: string;
  startTime?: DateTimeString;
  endTime?: DateTimeString;
}

/** Registry credential for private Docker images */
export interface RegistryCredential {
  id: string;
  name: string;
  username: string;
  registry: "DOCKER" | "GITHUB" | "GITLAB";
  ownerId: OwnerId;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface CreateRegistryCredentialParams {
  name: string;
  ownerId: OwnerId;
  registry: "DOCKER" | "GITHUB" | "GITLAB";
  username: string;
  authToken: string;
}

export interface UpdateRegistryCredentialParams {
  name?: string;
  username?: string;
  authToken?: string;
}
