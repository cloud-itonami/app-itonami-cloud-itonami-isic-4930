import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFlowVolume {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billingAmount: {
      displayName: 'BillingAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meterId: {
      displayName: 'MeterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordTimestamp: {
      displayName: 'RecordTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    volumeCubicMeters: {
      displayName: 'VolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Create a new flow-volume/billing telemetry record for a pipeline segment.
   */
  export interface Params {
    readonly billingAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeCubicMeters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new flow-volume/billing telemetry record for a pipeline segment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFlowVolume.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFlowVolume.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new flow-volume/billing telemetry record for a pipeline segment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} billingAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [meterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} recordTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeCubicMeters
 */
export interface logFlowVolume extends ActionDefinition<logFlowVolume.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFlowVolume';
    description: 'Create a new flow-volume/billing telemetry record for a pipeline segment.';
    displayName: 'Log Flow Volume';
    modifiedEntities: {
      FlowVolumeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logFlowVolume.ParamsDefinition;
    rid: 'ri.action.log-flow-volume';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-flow-volume';

    signatures: logFlowVolume.Signatures;
  };
  apiName: 'logFlowVolume';
  type: 'action';
  unsanitizedApiName: 'log-flow-volume';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFlowVolume: logFlowVolume = {
  apiName: 'logFlowVolume',
  type: 'action',
  unsanitizedApiName: 'log-flow-volume',
  osdkMetadata: $osdkMetadata,
};
