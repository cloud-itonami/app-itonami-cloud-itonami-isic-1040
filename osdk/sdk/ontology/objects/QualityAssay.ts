import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingBatch } from './ManufacturingBatch.js';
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

export namespace QualityAssay {
  export type PropertyKeys =
    | 'assayedAt'
    | 'assayId'
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'ffaPercent'
    | 'governanceStatus'
    | 'moisturePercent'
    | 'passesThreshold'
    | 'pvValue'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly batch: $SingleLinkAccessor<ManufacturingBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssayedAt'
     */
    readonly assayedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssayId'
     */
    readonly assayId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FfaPercent'
     */
    readonly ffaPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MoisturePercent'
     */
    readonly moisturePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassesThreshold'
     */
    readonly passesThreshold: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PvValue'
     */
    readonly pvValue: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QualityAssay, QualityAssay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityAssay.Props = keyof QualityAssay.Props,
  > = $Osdk.Instance<QualityAssay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityAssay.Props = keyof QualityAssay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QualityAssay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QualityAssay';
  primaryKeyApiName: 'assayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QualityAssay.ObjectSet;
    props: QualityAssay.Props;
    linksType: QualityAssay.Links;
    strictProps: QualityAssay.StrictProps;
    requiredProps: 'assayId';
    apiName: 'QualityAssay';
    description: 'A laboratory quality measurement record (FFA, peroxide value, moisture) performed on a manufacturing batch.';
    displayName: 'Quality Assay';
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
      batch: $ObjectMetadata.Link<ManufacturingBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assayId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssayedAt'
       */
      assayedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssayId'
       */
      assayId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FfaPercent'
       */
      ffaPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MoisturePercent'
       */
      moisturePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassesThreshold'
       */
      passesThreshold: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PvValue'
       */
      pvValue: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.QualityAssay';
    status: 'ACTIVE';
    titleProperty: 'assayId';
    type: 'object';
    visibility: undefined;
  };
}

export const QualityAssay = {
  type: 'object',
  apiName: 'QualityAssay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QualityAssay',
  },
} satisfies QualityAssay & { internalDoNotUseMetadata: { rid: string } } as QualityAssay;
