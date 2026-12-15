import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowVolumeRecord } from './FlowVolumeRecord.js';
import type { IntegrityInspection } from './IntegrityInspection.js';
import type { MaintenanceCrew } from './MaintenanceCrew.js';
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

export namespace PipelineSegment {
  export type PropertyKeys =
    | 'commissionDate'
    | 'createdAt'
    | 'diameterMm'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lengthKm'
    | 'mediumType'
    | 'segmentCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crew: $SingleLinkAccessor<MaintenanceCrew>;
    readonly flowRecords: FlowVolumeRecord.ObjectSet;
    readonly inspections: IntegrityInspection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionDate'
     */
    readonly commissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiameterMm'
     */
    readonly diameterMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LengthKm'
     */
    readonly lengthKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MediumType'
     */
    readonly mediumType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentCode'
     */
    readonly segmentCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PipelineSegment, PipelineSegment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineSegment.Props = keyof PipelineSegment.Props,
  > = $Osdk.Instance<PipelineSegment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineSegment.Props = keyof PipelineSegment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PipelineSegment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PipelineSegment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PipelineSegment.ObjectSet;
    props: PipelineSegment.Props;
    linksType: PipelineSegment.Links;
    strictProps: PipelineSegment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PipelineSegment';
    description: 'A physical or logical segment of the pipeline network managed by the operator, bounded by metering and inspection points.';
    displayName: 'Pipeline Segment';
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
      crew: $ObjectMetadata.Link<MaintenanceCrew, false>;
      flowRecords: $ObjectMetadata.Link<FlowVolumeRecord, true>;
      inspections: $ObjectMetadata.Link<IntegrityInspection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionDate'
       */
      commissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiameterMm'
       */
      diameterMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LengthKm'
       */
      lengthKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MediumType'
       */
      mediumType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentCode'
       */
      segmentCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PipelineSegment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PipelineSegment = {
  type: 'object',
  apiName: 'PipelineSegment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PipelineSegment',
  },
} satisfies PipelineSegment & { internalDoNotUseMetadata: { rid: string } } as PipelineSegment;
