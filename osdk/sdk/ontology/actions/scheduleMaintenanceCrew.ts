import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleMaintenanceCrew {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFrom: {
      displayName: 'ActiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    activeTo: {
      displayName: 'ActiveTo';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewSize: {
      displayName: 'CrewSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assign or update the scheduling window for a maintenance crew on a pipeline segment.
   */
  export interface Params {
    readonly activeFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly activeTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly crewSize: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or update the scheduling window for a maintenance crew on a pipeline segment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleMaintenanceCrew.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleMaintenanceCrew.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or update the scheduling window for a maintenance crew on a pipeline segment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeTo]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"integer">} crewSize
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleMaintenanceCrew extends ActionDefinition<scheduleMaintenanceCrew.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleMaintenanceCrew';
    description: 'Assign or update the scheduling window for a maintenance crew on a pipeline segment.';
    displayName: 'Schedule Maintenance Crew';
    modifiedEntities: {
      MaintenanceCrew: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleMaintenanceCrew.ParamsDefinition;
    rid: 'ri.action.schedule-maintenance-crew';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-maintenance-crew';

    signatures: scheduleMaintenanceCrew.Signatures;
  };
  apiName: 'scheduleMaintenanceCrew';
  type: 'action';
  unsanitizedApiName: 'schedule-maintenance-crew';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleMaintenanceCrew: scheduleMaintenanceCrew = {
  apiName: 'scheduleMaintenanceCrew',
  type: 'action',
  unsanitizedApiName: 'schedule-maintenance-crew',
  osdkMetadata: $osdkMetadata,
};
