import type { OwnerId, ServiceId, DateTimeString } from "./common.js";

/** Workspace-level notification settings */
export interface NotificationSettings {
  ownerId: OwnerId;
  notificationsToSend: "none" | "failure" | "all";
  previewNotificationsEnabled: boolean;
  emailEnabled: boolean;
  slackEnabled: boolean;
  webhookEnabled: boolean;
}

/** Per-service notification override */
export interface NotificationOverride {
  serviceId: ServiceId;
  notificationsToSend: "none" | "failure" | "all";
  previewNotificationsEnabled: boolean;
}

export interface UpdateNotificationSettingsParams {
  notificationsToSend?: "none" | "failure" | "all";
  previewNotificationsEnabled?: boolean;
  emailEnabled?: boolean;
  slackEnabled?: boolean;
  webhookEnabled?: boolean;
}

export interface UpdateNotificationOverrideParams {
  notificationsToSend?: "none" | "failure" | "all";
  previewNotificationsEnabled?: boolean;
}

/** A webhook endpoint for Render notifications */
export interface Webhook {
  id: string;
  url: string;
  ownerId: OwnerId;
  secret: string;
  enabled: boolean;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

export interface CreateWebhookParams {
  url: string;
  ownerId: OwnerId;
  secret?: string;
}

export interface UpdateWebhookParams {
  url?: string;
  secret?: string;
  enabled?: boolean;
}
