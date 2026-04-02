import type {
  CustomDomainId,
  ServiceId,
  DomainVerificationStatus,
  DomainType,
  DateTimeString,
  PaginationParams,
} from "./common.js";

/** A custom domain attached to a Render service */
export interface CustomDomain {
  id: CustomDomainId;
  name: string;
  domainType: DomainType;
  verificationStatus: DomainVerificationStatus;
  redirectForName: string;
  serviceId: ServiceId;
  createdAt: DateTimeString;
}

/** DNS verification details for a custom domain */
export interface DomainVerification {
  id: CustomDomainId;
  name: string;
  verificationStatus: DomainVerificationStatus;
  dnsRecords: DnsRecord[];
}

export interface DnsRecord {
  type: "CNAME" | "A" | "AAAA" | "TXT";
  name: string;
  value: string;
}

export interface ListCustomDomainsParams extends PaginationParams {
  name?: string[];
  domainType?: DomainType[];
  verificationStatus?: DomainVerificationStatus[];
  createdBefore?: DateTimeString;
  createdAfter?: DateTimeString;
}

export interface AddCustomDomainParams {
  name: string;
}
