import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QualityAssay } from './QualityAssay.js';
import type { ExtractionEquipment } from './ExtractionEquipment.js';
import type { ShipmentOrder } from './ShipmentOrder.js';
import type { RawMaterialIntake } from './RawMaterialIntake.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ManufacturingBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'intakeVolumeLiters'
    | 'isFoodGrade'
    | 'productType'
    | 'refiningStage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assays: QualityAssay.ObjectSet;
    readonly decision: $SingleLinkAccessor<GovernorDecision>;
    readonly equipmentRecords: ExtractionEquipment.ObjectSet;
    readonly intake: $SingleLinkAccessor<RawMaterialIntake>;
    readonly orders: ShipmentOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeVolumeLiters'
     */
    readonly intakeVolumeLiters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFoodGrade'
     */
    readonly isFoodGrade: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductType'
     */
    readonly productType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefiningStage'
     */
    readonly refiningStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManufacturingBatch, ManufacturingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = $Osdk.Instance<ManufacturingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingBatch.Props = keyof ManufacturingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManufacturingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManufacturingBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManufacturingBatch.ObjectSet;
    props: ManufacturingBatch.Props;
    linksType: ManufacturingBatch.Links;
    strictProps: ManufacturingBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'ManufacturingBatch';
    description: 'A single production batch of vegetable or animal oil/fat tracked from raw intake through refining to shipment.';
    displayName: 'Manufacturing Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assays: $ObjectMetadata.Link<QualityAssay, true>;
      decision: $ObjectMetadata.Link<GovernorDecision, false>;
      equipmentRecords: $ObjectMetadata.Link<ExtractionEquipment, true>;
      intake: $ObjectMetadata.Link<RawMaterialIntake, false>;
      orders: $ObjectMetadata.Link<ShipmentOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeVolumeLiters'
       */
      intakeVolumeLiters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFoodGrade'
       */
      isFoodGrade: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductType'
       */
      productType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefiningStage'
       */
      refiningStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ManufacturingBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManufacturingBatch = {
  type: 'object',
  apiName: 'ManufacturingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManufacturingBatch',
  },
} satisfies ManufacturingBatch & { internalDoNotUseMetadata: { rid: string } } as ManufacturingBatch;
