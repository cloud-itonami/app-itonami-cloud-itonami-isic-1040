import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEquipmentMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    machineType: {
      displayName: 'MachineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsSafetyClass: {
      displayName: 'RoboticsSafetyClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an extraction or refining machine as requiring maintenance and update its operational status.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly machineType: ActionParam.PrimitiveType<'string'>;

    readonly roboticsSafetyClass: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an extraction or refining machine as requiring maintenance and update its operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEquipmentMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEquipmentMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an extraction or refining machine as requiring maintenance and update its operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"string">} machineType
 * @param {ActionParam.PrimitiveType<"string">} roboticsSafetyClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEquipmentMaintenance extends ActionDefinition<flagEquipmentMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEquipmentMaintenance';
    description: 'Mark an extraction or refining machine as requiring maintenance and update its operational status.';
    displayName: 'Flag Equipment Maintenance';
    modifiedEntities: {
      ExtractionEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEquipmentMaintenance.ParamsDefinition;
    rid: 'ri.action.flag-equipment-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-equipment-maintenance';

    signatures: flagEquipmentMaintenance.Signatures;
  };
  apiName: 'flagEquipmentMaintenance';
  type: 'action';
  unsanitizedApiName: 'flag-equipment-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEquipmentMaintenance: flagEquipmentMaintenance = {
  apiName: 'flagEquipmentMaintenance',
  type: 'action',
  unsanitizedApiName: 'flag-equipment-maintenance',
  osdkMetadata: $osdkMetadata,
};
