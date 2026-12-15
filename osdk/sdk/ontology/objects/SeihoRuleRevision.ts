import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeihoRegulatoryRule } from './SeihoRegulatoryRule.js';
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

export namespace SeihoRuleRevision {
  export type PropertyKeys =
    | 'approvedDate'
    | 'changeSummary'
    | 'createdAt'
    | 'diffLineCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'revisionId'
    | 'revisionNumber'
    | 'ruleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentRule: $SingleLinkAccessor<SeihoRegulatoryRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedDate'
     */
    readonly approvedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChangeSummary'
     */
    readonly changeSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiffLineCount'
     */
    readonly diffLineCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionId'
     */
    readonly revisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RevisionNumber'
     */
    readonly revisionNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeihoRuleRevision, SeihoRuleRevision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihoRuleRevision.Props = keyof SeihoRuleRevision.Props,
  > = $Osdk.Instance<SeihoRuleRevision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeihoRuleRevision.Props = keyof SeihoRuleRevision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeihoRuleRevision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeihoRuleRevision';
  primaryKeyApiName: 'revisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeihoRuleRevision.ObjectSet;
    props: SeihoRuleRevision.Props;
    linksType: SeihoRuleRevision.Links;
    strictProps: SeihoRuleRevision.StrictProps;
    requiredProps: 'revisionId';
    apiName: 'SeihoRuleRevision';
    description: 'A specific revision of a regulatory rule, tracking changes and approval history.';
    displayName: 'Seiho Rule Revision';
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
      parentRule: $ObjectMetadata.Link<SeihoRegulatoryRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'revisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedDate'
       */
      approvedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChangeSummary'
       */
      changeSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiffLineCount'
       */
      diffLineCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionId'
       */
      revisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionNumber'
       */
      revisionNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SeihoRuleRevision';
    status: 'ACTIVE';
    titleProperty: 'revisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeihoRuleRevision = {
  type: 'object',
  apiName: 'SeihoRuleRevision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'revisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeihoRuleRevision',
  },
} satisfies SeihoRuleRevision & { internalDoNotUseMetadata: { rid: string } } as SeihoRuleRevision;
