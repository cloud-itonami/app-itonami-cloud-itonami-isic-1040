export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1040" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-104-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilsfatsmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1040" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oils and Fats Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1040 vegetable and animal oil/fat manufacturing coordination covering batch traceability, quality assay, extraction equipment, and shipment logistics under the OilsFatsOps-LLM govern" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oils-fats-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManufacturingBatch": "batchId",
  "QualityAssay": "assayId",
  "ExtractionEquipment": "equipmentId",
  "ShipmentOrder": "orderId",
  "GovernorDecision": "decisionId",
  "RawMaterialIntake": "intakeId"
} as const;
export const ACTION_BINDINGS = {
  "log-batch-intake": {
    "objectType": "ManufacturingBatch",
    "primaryKey": "batchId"
  },
  "record-quality-assay": {
    "objectType": "QualityAssay",
    "primaryKey": "assayId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "flag-equipment-maintenance": {
    "objectType": "ExtractionEquipment",
    "primaryKey": "equipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
