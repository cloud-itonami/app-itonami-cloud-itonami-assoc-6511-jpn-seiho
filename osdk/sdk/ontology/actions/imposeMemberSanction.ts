import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace imposeMemberSanction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    expiryDate: {
      displayName: 'ExpiryDate';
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
    imposedDate: {
      displayName: 'ImposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sanctionId: {
      displayName: 'SanctionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionType: {
      displayName: 'SanctionType';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Creates a new sanction record against a member organization and updates their sanctioned status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sanctionId: ActionParam.PrimitiveType<'string'>;

    readonly sanctionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new sanction record against a member organization and updates their sanctioned status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: imposeMemberSanction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<imposeMemberSanction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new sanction record against a member organization and updates their sanctioned status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} imposedDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"string">} sanctionId
 * @param {ActionParam.PrimitiveType<"string">} sanctionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface imposeMemberSanction extends ActionDefinition<imposeMemberSanction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'imposeMemberSanction';
    description: 'Creates a new sanction record against a member organization and updates their sanctioned status.';
    displayName: 'Impose Member Sanction';
    modifiedEntities: {
      SeihoSanctionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: imposeMemberSanction.ParamsDefinition;
    rid: 'ri.action.impose-member-sanction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'impose-member-sanction';

    signatures: imposeMemberSanction.Signatures;
  };
  apiName: 'imposeMemberSanction';
  type: 'action';
  unsanitizedApiName: 'impose-member-sanction';
  osdkMetadata: typeof $osdkMetadata;
}

export const imposeMemberSanction: imposeMemberSanction = {
  apiName: 'imposeMemberSanction',
  type: 'action',
  unsanitizedApiName: 'impose-member-sanction',
  osdkMetadata: $osdkMetadata,
};
