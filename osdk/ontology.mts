import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A furniture production batch logged across cutting, joinery/assembly, or finishing/upholstery lines with quality-grade, unit-count, and defect-rate data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    lineName: str(),
    qualityGrade: str(),
    unitCount: int(),
    defectRate: dbl(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenance = defineObject({
  apiName: "EquipmentMaintenance",
  displayName: "Equipment Maintenance Schedule",
  pluralDisplayName: "Equipment Maintenance Schedules",
  description: "A proposed maintenance schedule for cutting, sanding, or finishing equipment within the furniture plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    equipmentType: str(),
    scheduledDate: ts(),
    maintenanceType: str(),
    estimatedDurationHours: dbl(),
    proposedByAdvisor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during plant operations, requiring operator review and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severityLevel: str(),
    affectedLine: str(),
    description: str(),
    flaggedAt: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Outbound Shipment Order",
  pluralDisplayName: "Outbound Shipment Orders",
  description: "A proposed outbound furniture shipment coordinating batch outputs for delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    destinationRegion: str(),
    totalUnits: int(),
    shippingDate: ts(),
    carrierName: str(),
    proposedByAdvisor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing every advisor proposal, governor check, and operator decision in the plant operations workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    governorVerdict: str(),
    advisorRationale: str(),
    operatorDecision: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A qualified human operator who reviews and decides on advisor-proposed plant operations coordination actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    assignedLines: str(),
    active: bool(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchToAuditEntry = defineLink({
  apiName: "batchToAuditEntry",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceToAuditEntry = defineLink({
  apiName: "maintenanceToAuditEntry",
  one: {
    object: objEquipmentMaintenance,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceMaintenance",
      displayName: "sourceMaintenance",
      pluralDisplayName: "sourceMaintenance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernToAuditEntry = defineLink({
  apiName: "safetyConcernToAuditEntry",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceConcern",
      displayName: "sourceConcern",
      pluralDisplayName: "sourceConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentToAuditEntry = defineLink({
  apiName: "shipmentToAuditEntry",
  one: {
    object: objShipmentOrder,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceShipment",
      displayName: "sourceShipment",
      pluralDisplayName: "sourceShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorToAuditEntry = defineLink({
  apiName: "operatorToAuditEntry",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decidedBy",
      displayName: "decidedBy",
      pluralDisplayName: "decidedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Log a new furniture production batch with quality-grade, unit-count, and defect-rate data across cutting, joinery/assembly, or finishing/upholstery lines. Administrative data loggi",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    lineName: reqStr(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenance,
  apiName: "schedule-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Propose a maintenance schedule for cutting, sanding, or finishing equipment. The proposal is advisory only and requires operator approval through the governor check pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Surface a safety concern identified during plant operations for operator review. The flag triggers governor checks and routes the concern to the assigned plant operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqStr(),
    affectedLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "coordinate-shipment",
  displayName: "Coordinate Outbound Shipment",
  description: "Propose an outbound furniture shipment coordinating completed batch outputs for delivery to a destination region. Proposal only — final shipping decision rests with the plant opera",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    destinationRegion: reqStr(),
    totalUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "approve-audit-entry",
  displayName: "Approve Audit Entry",
  description: "Record an operator approval decision on a proposed plant operations action captured in the append-only audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    governorVerdict: reqStr(),
    advisorRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a flagged safety concern as resolved after operator investigation and corrective action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqStr(),
    affectedLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
