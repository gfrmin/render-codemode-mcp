/** An environment variable on a Render service or environment group */
export interface EnvVar {
  key: string;
  value: string;
}

/** A secret file on a Render service */
export interface SecretFile {
  name: string;
  contents: string;
}

/** Parameters for setting env vars (replaces all) */
export type UpdateEnvVarsParams = Array<{
  key: string;
  value?: string;
  generateValue?: boolean;
}>;

/** An environment group (shared env vars across services) */
export interface EnvGroup {
  id: string;
  name: string;
  ownerId: string;
  serviceLinks: ServiceLink[];
  envVars: EnvVar[];
  secretFiles: SecretFile[];
  createdAt: string;
  updatedAt: string;
}

export interface ServiceLink {
  id: string;
  name: string;
  type: string;
}
