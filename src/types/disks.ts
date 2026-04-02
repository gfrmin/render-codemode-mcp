import type {
  DiskId,
  ServiceId,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** A persistent disk attached to a Render service */
export interface Disk {
  id: DiskId;
  name: string;
  mountPath: string;
  sizeGB: number;
  serviceId: ServiceId;
  createdAt: DateTimeString;
  updatedAt: DateTimeString;
}

/** A snapshot of a persistent disk */
export interface DiskSnapshot {
  id: string;
  createdAt: DateTimeString;
  sizeBytes: number;
}

export interface ListDisksParams extends PaginationParams {
  serviceId?: ServiceId[];
}

export interface CreateDiskParams {
  serviceId: ServiceId;
  name: string;
  mountPath: string;
  sizeGB?: number;
}

export interface UpdateDiskParams {
  name?: string;
  mountPath?: string;
  sizeGB?: number;
}

export interface RestoreSnapshotParams {
  snapshotId: string;
}
