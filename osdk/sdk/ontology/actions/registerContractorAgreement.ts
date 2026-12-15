import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerContractorAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementValue: {
      displayName: 'AgreementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    contractorName: {
      displayName: 'ContractorName';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create or update a contractor procurement coordination agreement.
   */
  export interface Params {
    readonly agreementValue: ActionParam.PrimitiveType<'double'>;

    readonly contractorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a contractor procurement coordination agreement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerContractorAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerContractorAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a contractor procurement coordination agreement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} agreementValue
 * @param {ActionParam.PrimitiveType<"string">} contractorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerContractorAgreement extends ActionDefinition<registerContractorAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerContractorAgreement';
    description: 'Create or update a contractor procurement coordination agreement.';
    displayName: 'Register Contractor Agreement';
    modifiedEntities: {
      ContractorAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: registerContractorAgreement.ParamsDefinition;
    rid: 'ri.action.register-contractor-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-contractor-agreement';

    signatures: registerContractorAgreement.Signatures;
  };
  apiName: 'registerContractorAgreement';
  type: 'action';
  unsanitizedApiName: 'register-contractor-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerContractorAgreement: registerContractorAgreement = {
  apiName: 'registerContractorAgreement',
  type: 'action',
  unsanitizedApiName: 'register-contractor-agreement',
  osdkMetadata: $osdkMetadata,
};
