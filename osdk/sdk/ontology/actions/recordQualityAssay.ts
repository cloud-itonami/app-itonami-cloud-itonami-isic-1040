import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityAssay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assayedAt: {
      displayName: 'AssayedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assayId: {
      displayName: 'AssayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ffaPercent: {
      displayName: 'FfaPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passesThreshold: {
      displayName: 'PassesThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pvValue: {
      displayName: 'PvValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Log a new FFA/PV/moisture assay result against a manufacturing batch.
   */
  export interface Params {
    readonly assayedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assayId: ActionParam.PrimitiveType<'string'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly ffaPercent: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly passesThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pvValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new FFA/PV/moisture assay result against a manufacturing batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityAssay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityAssay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new FFA/PV/moisture assay result against a manufacturing batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assayedAt]
 * @param {ActionParam.PrimitiveType<"string">} assayId
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} ffaPercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"boolean">} [passesThreshold]
 * @param {ActionParam.PrimitiveType<"double">} pvValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityAssay extends ActionDefinition<recordQualityAssay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityAssay';
    description: 'Log a new FFA/PV/moisture assay result against a manufacturing batch.';
    displayName: 'Record Quality Assay';
    modifiedEntities: {
      QualityAssay: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityAssay.ParamsDefinition;
    rid: 'ri.action.record-quality-assay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-assay';

    signatures: recordQualityAssay.Signatures;
  };
  apiName: 'recordQualityAssay';
  type: 'action';
  unsanitizedApiName: 'record-quality-assay';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityAssay: recordQualityAssay = {
  apiName: 'recordQualityAssay',
  type: 'action',
  unsanitizedApiName: 'record-quality-assay',
  osdkMetadata: $osdkMetadata,
};
