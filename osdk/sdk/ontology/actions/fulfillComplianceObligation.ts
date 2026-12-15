import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedDate: {
      displayName: 'LastVerifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationDescription: {
      displayName: 'ObligationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: true;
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
   * Marks a compliance obligation as fulfilled and records the verification timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationDescription: ActionParam.PrimitiveType<'string'>;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance obligation as fulfilled and records the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance obligation as fulfilled and records the verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadlineDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFulfilled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedDate]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"string">} obligationDescription
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"integer">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillComplianceObligation extends ActionDefinition<fulfillComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillComplianceObligation';
    description: 'Marks a compliance obligation as fulfilled and records the verification timestamp.';
    displayName: 'Fulfill Compliance Obligation';
    modifiedEntities: {
      SeihoComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillComplianceObligation.ParamsDefinition;
    rid: 'ri.action.fulfill-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-compliance-obligation';

    signatures: fulfillComplianceObligation.Signatures;
  };
  apiName: 'fulfillComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'fulfill-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillComplianceObligation: fulfillComplianceObligation = {
  apiName: 'fulfillComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'fulfill-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
