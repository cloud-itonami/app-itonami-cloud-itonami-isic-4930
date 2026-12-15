import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4930 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "A physical or logical segment of the pipeline network managed by the operator, bounded by metering and inspection points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    mediumType: str(),
    lengthKm: dbl(),
    diameterMm: int(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowVolumeRecord = defineObject({
  apiName: "FlowVolumeRecord",
  displayName: "Flow Volume Record",
  pluralDisplayName: "Flow Volume Records",
  description: "A telemetry record capturing volume throughput and billing data for a pipeline segment over a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordTimestamp: ts(),
    volumeCubicMeters: dbl(),
    billingAmount: dbl(),
    meterId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityInspection = defineObject({
  apiName: "IntegrityInspection",
  displayName: "Integrity Inspection",
  pluralDisplayName: "Integrity Inspections",
  description: "An inspection event on a pipeline segment to assess structural and coating integrity per regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionDate: ts(),
    method: str(),
    anomalyCount: int(),
    severityLevel: str(),
    nextDueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceCrew = defineObject({
  apiName: "MaintenanceCrew",
  displayName: "Maintenance Crew",
  pluralDisplayName: "Maintenance Crews",
  description: "A scheduled or registered crew assigned to right-of-way maintenance and pipeline integrity work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    crewSize: int(),
    certificationLevel: str(),
    activeFrom: ts(),
    activeTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractorAgreement = defineObject({
  apiName: "ContractorAgreement",
  displayName: "Contractor Agreement",
  pluralDisplayName: "Contractor Agreements",
  description: "A procurement coordination record linking a registered contractor to equipment or service supply for pipeline operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractorName: str(),
    agreementValue: dbl(),
    effectiveDate: ts(),
    expiryDate: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityConcernFlag = defineObject({
  apiName: "IntegrityConcernFlag",
  displayName: "Integrity Concern Flag",
  pluralDisplayName: "Integrity Concern Flags",
  description: "A flag raised when an integrity concern is identified on a pipeline segment, triggering investigation and remediation workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagTimestamp: ts(),
    concernType: str(),
    severityRank: int(),
    isResolved: bool(),
    resolutionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSegmentFlowRecords = defineLink({
  apiName: "segmentFlowRecords",
  one: {
    object: objPipelineSegment,
    metadata: {
      apiName: "flowRecords",
      displayName: "flowRecords",
      pluralDisplayName: "flowRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowVolumeRecord,
    metadata: {
      apiName: "segment",
      displayName: "segment",
      pluralDisplayName: "segment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentIntegrityInspections = defineLink({
  apiName: "segmentIntegrityInspections",
  one: {
    object: objPipelineSegment,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityInspection,
    metadata: {
      apiName: "segment",
      displayName: "segment",
      pluralDisplayName: "segment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignedToSegment = defineLink({
  apiName: "crewAssignedToSegment",
  one: {
    object: objMaintenanceCrew,
    metadata: {
      apiName: "assignedSegments",
      displayName: "assignedSegments",
      pluralDisplayName: "assignedSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineSegment,
    metadata: {
      apiName: "crew",
      displayName: "crew",
      pluralDisplayName: "crew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractorSuppliesCrew = defineLink({
  apiName: "contractorSuppliesCrew",
  one: {
    object: objContractorAgreement,
    metadata: {
      apiName: "suppliedCrews",
      displayName: "suppliedCrews",
      pluralDisplayName: "suppliedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceCrew,
    metadata: {
      apiName: "contractor",
      displayName: "contractor",
      pluralDisplayName: "contractor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionRaisedConcern = defineLink({
  apiName: "inspectionRaisedConcern",
  one: {
    object: objIntegrityInspection,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityConcernFlag,
    metadata: {
      apiName: "inspection",
      displayName: "inspection",
      pluralDisplayName: "inspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogFlowVolume = defineCreateObjectAction({
  objectType: objFlowVolumeRecord,
  apiName: "log-flow-volume",
  displayName: "Log Flow Volume",
  description: "Create a new flow-volume/billing telemetry record for a pipeline segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordTimestamp: reqTs(),
    volumeCubicMeters: reqDbl(),
    billingAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenanceCrew = defineCreateObjectAction({
  objectType: objMaintenanceCrew,
  apiName: "schedule-maintenance-crew",
  displayName: "Schedule Maintenance Crew",
  description: "Assign or update the scheduling window for a maintenance crew on a pipeline segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    crewSize: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagIntegrityConcern = defineCreateObjectAction({
  objectType: objIntegrityConcernFlag,
  apiName: "flag-integrity-concern",
  displayName: "Flag Integrity Concern",
  description: "Raise a new integrity concern flag on a pipeline segment based on inspection findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagTimestamp: reqTs(),
    concernType: reqStr(),
    severityRank: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIntegrityConcern = defineCreateObjectAction({
  objectType: objIntegrityConcernFlag,
  apiName: "resolve-integrity-concern",
  displayName: "Resolve Integrity Concern",
  description: "Mark an existing integrity concern flag as resolved with a resolution date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagTimestamp: reqTs(),
    concernType: reqStr(),
    severityRank: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterContractorAgreement = defineCreateObjectAction({
  objectType: objContractorAgreement,
  apiName: "register-contractor-agreement",
  displayName: "Register Contractor Agreement",
  description: "Create or update a contractor procurement coordination agreement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractorName: reqStr(),
    agreementValue: reqDbl(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
