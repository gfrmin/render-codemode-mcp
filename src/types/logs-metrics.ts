import type { DateTimeString, ServiceId } from "./common.js";

/** Log query parameters */
export interface LogQueryParams {
  host?: string;
  instance?: string;
  level?: LogLevel[];
  text?: string;
  startTime?: DateTimeString;
  endTime?: DateTimeString;
  limit?: number;
  direction?: "forward" | "backward";
}

export type LogLevel = "debug" | "info" | "warn" | "error" | "critical";

/** A log entry */
export interface LogEntry {
  id: string;
  timestamp: DateTimeString;
  level: LogLevel;
  message: string;
  host: string;
  instance: string;
}

/** Metric query parameters */
export interface MetricQueryParams {
  startTime: DateTimeString;
  endTime: DateTimeString;
  step?: number;
  instance?: string;
}

/** Metric types available */
export type MetricPath =
  | "cpu"
  | "memory"
  | "http_requests"
  | "http_latency"
  | "bandwidth"
  | "disk_usage"
  | "disk_capacity"
  | "active_connections"
  | "replication_lag";

/** A metric data point */
export interface MetricPoint {
  timestamp: DateTimeString;
  value: number;
}

/** Metric query result */
export interface MetricResult {
  metric: MetricPath;
  instance: string;
  labels: Record<string, string>;
  dataPoints: MetricPoint[];
}
