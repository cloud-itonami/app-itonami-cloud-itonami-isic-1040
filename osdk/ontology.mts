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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1040 under ADR-2608130100 and ADR-0093.",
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

export const objManufacturingBatch = defineObject({
  apiName: "ManufacturingBatch",
  displayName: "Manufacturing Batch",
  pluralDisplayName: "Manufacturing Batchs",
  description: "A single production batch of vegetable or animal oil/fat tracked from raw intake through refining to shipment.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    intakeVolumeLiters: dbl(),
    refiningStage: str(),
    isFoodGrade: bool(),
    intakeId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAssay = defineObject({
  apiName: "QualityAssay",
  displayName: "Quality Assay",
  pluralDisplayName: "Quality Assays",
  description: "A laboratory quality measurement record (FFA, peroxide value, moisture) performed on a manufacturing batch.",
  primaryKeyPropertyApiName: "assayId",
  titlePropertyApiName: "assayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assayId: str(),
    ffaPercent: dbl(),
    pvValue: dbl(),
    moisturePercent: dbl(),
    passesThreshold: bool(),
    assayedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionEquipment = defineObject({
  apiName: "ExtractionEquipment",
  displayName: "Extraction Equipment",
  pluralDisplayName: "Extraction Equipments",
  description: "A physical extraction or refining machine in the manufacturing facility, controlled by robots under safety classes.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    machineType: str(),
    roboticsSafetyClass: str(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    batchId: str(),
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
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "A logistics order for dispatching finished oil/fat products to downstream buyers.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    isColdChain: bool(),
    dispatchedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger entry recording the independent governor's approval or rejection of a manufacturing action.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    actionType: str(),
    approved: bool(),
    reasonCode: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialIntake = defineObject({
  apiName: "RawMaterialIntake",
  displayName: "Raw Material Intake",
  pluralDisplayName: "Raw Material Intakes",
  description: "A record of raw vegetable or animal feedstock received at the facility for processing.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    supplierName: str(),
    originCountry: str(),
    weightKg: dbl(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasAssay = defineLink({
  apiName: "batchHasAssay",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "assays",
      displayName: "assays",
      pluralDisplayName: "assays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityAssay,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchUsesEquipment = defineLink({
  apiName: "batchUsesEquipment",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionEquipment,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchFulfillsOrder = defineLink({
  apiName: "batchFulfillsOrder",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkIntakeFeedsBatch = defineLink({
  apiName: "intakeFeedsBatch",
  one: {
    object: objRawMaterialIntake,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "intake",
      displayName: "intake",
      pluralDisplayName: "intake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkGovernorGatesAction = defineLink({
  apiName: "governorGatesAction",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedBatches",
      displayName: "gatedBatches",
      pluralDisplayName: "gatedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionLogBatchIntake = defineCreateObjectAction({
  objectType: objManufacturingBatch,
  apiName: "log-batch-intake",
  displayName: "Log Batch Intake",
  description: "Create a new manufacturing batch record from raw material intake data, gated by the governor.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    intakeVolumeLiters: reqDbl(),
    refiningStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityAssay = defineCreateObjectAction({
  objectType: objQualityAssay,
  apiName: "record-quality-assay",
  displayName: "Record Quality Assay",
  description: "Log a new FFA/PV/moisture assay result against a manufacturing batch.",
  status: "active",
  parameterConfiguration: {
    assayId: reqStr(),
    ffaPercent: reqDbl(),
    pvValue: reqDbl(),
    moisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Mark a shipment order as dispatched and trigger logistics tracking.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    isColdChain: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Record the independent governor's approval of a gated manufacturing action.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    actionType: reqStr(),
    approved: reqBool(),
    reasonCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEquipmentMaintenance = defineCreateObjectAction({
  objectType: objExtractionEquipment,
  apiName: "flag-equipment-maintenance",
  displayName: "Flag Equipment Maintenance",
  description: "Mark an extraction or refining machine as requiring maintenance and update its operational status.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    machineType: reqStr(),
    roboticsSafetyClass: reqStr(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
