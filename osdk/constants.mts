export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4930" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-493-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pipelinetransportadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4930" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pipeline Transport Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for pipeline-transport operations coordination covering flow-volume/billing telemetry, integrity inspection, right-of-way maintenance scheduling, contractor procurement, and integrity-concern" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pipeline-transport-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PipelineSegment": "entityId",
  "FlowVolumeRecord": "entityId",
  "IntegrityInspection": "entityId",
  "MaintenanceCrew": "entityId",
  "ContractorAgreement": "entityId",
  "IntegrityConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-flow-volume": {
    "objectType": "FlowVolumeRecord",
    "primaryKey": "entityId"
  },
  "schedule-maintenance-crew": {
    "objectType": "MaintenanceCrew",
    "primaryKey": "entityId"
  },
  "flag-integrity-concern": {
    "objectType": "IntegrityConcernFlag",
    "primaryKey": "entityId"
  },
  "resolve-integrity-concern": {
    "objectType": "IntegrityConcernFlag",
    "primaryKey": "entityId"
  },
  "register-contractor-agreement": {
    "objectType": "ContractorAgreement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
