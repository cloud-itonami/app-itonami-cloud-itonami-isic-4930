import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveIntegrityConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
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
    flagTimestamp: {
      displayName: 'FlagTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityRank: {
      displayName: 'SeverityRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Mark an existing integrity concern flag as resolved with a resolution date.
   */
  export interface Params {
    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityRank: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an existing integrity concern flag as resolved with a resolution date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveIntegrityConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveIntegrityConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an existing integrity concern flag as resolved with a resolution date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} flagTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"integer">} severityRank
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveIntegrityConcern extends ActionDefinition<resolveIntegrityConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveIntegrityConcern';
    description: 'Mark an existing integrity concern flag as resolved with a resolution date.';
    displayName: 'Resolve Integrity Concern';
    modifiedEntities: {
      IntegrityConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveIntegrityConcern.ParamsDefinition;
    rid: 'ri.action.resolve-integrity-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-integrity-concern';

    signatures: resolveIntegrityConcern.Signatures;
  };
  apiName: 'resolveIntegrityConcern';
  type: 'action';
  unsanitizedApiName: 'resolve-integrity-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveIntegrityConcern: resolveIntegrityConcern = {
  apiName: 'resolveIntegrityConcern',
  type: 'action',
  unsanitizedApiName: 'resolve-integrity-concern',
  osdkMetadata: $osdkMetadata,
};
