import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6511-jpn-seiho under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeihoRegulatoryRule = defineObject({
  apiName: "SeihoRegulatoryRule",
  displayName: "Seiho Regulatory Rule",
  pluralDisplayName: "Seiho Regulatory Rules",
  description: "A self-regulatory rule published by the Life Insurance Association of Japan (LIAJ/Seiho) under ISIC 6511.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihoMemberOrganization = defineObject({
  apiName: "SeihoMemberOrganization",
  displayName: "Seiho Member Organization",
  pluralDisplayName: "Seiho Member Organizations",
  description: "A life insurance company or entity that is a member of the Life Insurance Association of Japan.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    complianceScore: dbl(),
    isSanctioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihoComplianceObligation = defineObject({
  apiName: "SeihoComplianceObligation",
  displayName: "Seiho Compliance Obligation",
  pluralDisplayName: "Seiho Compliance Obligations",
  description: "A specific obligation imposed on a member organization by a regulatory rule.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadlineDate: ts(),
    isFulfilled: bool(),
    severityLevel: int(),
    lastVerifiedDate: ts(),
    ruleId: str(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihoAuditLedgerEntry = defineObject({
  apiName: "SeihoAuditLedgerEntry",
  displayName: "Seiho Audit Ledger Entry",
  pluralDisplayName: "Seiho Audit Ledger Entrys",
  description: "An immutable audit record documenting a compliance event or rule change.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    eventDescription: str(),
    actorId: str(),
    isImmutable: bool(),
    verificationHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihoRuleRevision = defineObject({
  apiName: "SeihoRuleRevision",
  displayName: "Seiho Rule Revision",
  pluralDisplayName: "Seiho Rule Revisions",
  description: "A specific revision of a regulatory rule, tracking changes and approval history.",
  primaryKeyPropertyApiName: "revisionId",
  titlePropertyApiName: "revisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revisionId: str(),
    revisionNumber: int(),
    changeSummary: str(),
    approvedDate: ts(),
    isPublished: bool(),
    diffLineCount: int(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeihoSanctionRecord = defineObject({
  apiName: "SeihoSanctionRecord",
  displayName: "Seiho Sanction Record",
  pluralDisplayName: "Seiho Sanction Records",
  description: "A disciplinary sanction imposed on a member organization for rule violations.",
  primaryKeyPropertyApiName: "sanctionId",
  titlePropertyApiName: "sanctionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sanctionId: str(),
    sanctionType: str(),
    imposedDate: ts(),
    expiryDate: ts(),
    violationCount: int(),
    isAppealable: bool(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleImposesObligation = defineLink({
  apiName: "ruleImposesObligation",
  one: {
    object: objSeihoRegulatoryRule,
    metadata: {
      apiName: "imposedObligations",
      displayName: "imposedObligations",
      pluralDisplayName: "imposedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihoComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMemberSubjectToObligation = defineLink({
  apiName: "memberSubjectToObligation",
  one: {
    object: objSeihoMemberOrganization,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihoComplianceObligation,
    metadata: {
      apiName: "subjectMember",
      displayName: "subjectMember",
      pluralDisplayName: "subjectMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkRuleHasRevision = defineLink({
  apiName: "ruleHasRevision",
  one: {
    object: objSeihoRegulatoryRule,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihoRuleRevision,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMemberReceivedSanction = defineLink({
  apiName: "memberReceivedSanction",
  one: {
    object: objSeihoMemberOrganization,
    metadata: {
      apiName: "sanctions",
      displayName: "sanctions",
      pluralDisplayName: "sanctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihoSanctionRecord,
    metadata: {
      apiName: "sanctionedMember",
      displayName: "sanctionedMember",
      pluralDisplayName: "sanctionedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkAuditEventReferencesRule = defineLink({
  apiName: "auditEventReferencesRule",
  one: {
    object: objSeihoAuditLedgerEntry,
    metadata: {
      apiName: "referencedRules",
      displayName: "referencedRules",
      pluralDisplayName: "referencedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeihoRegulatoryRule,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionPublishRuleRevision = defineCreateObjectAction({
  objectType: objSeihoRuleRevision,
  apiName: "publish-rule-revision",
  displayName: "Publish Rule Revision",
  description: "Publishes an approved rule revision, making it the current effective version and creating an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    revisionId: reqStr(),
    revisionNumber: reqInt(),
    changeSummary: reqStr(),
    approvedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objSeihoComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Marks a compliance obligation as fulfilled and records the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationDescription: reqStr(),
    deadlineDate: reqTs(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionImposeMemberSanction = defineCreateObjectAction({
  objectType: objSeihoSanctionRecord,
  apiName: "impose-member-sanction",
  displayName: "Impose Member Sanction",
  description: "Creates a new sanction record against a member organization and updates their sanctioned status.",
  status: "active",
  parameterConfiguration: {
    sanctionId: reqStr(),
    sanctionType: reqStr(),
    imposedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objSeihoAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry as immutable, computing and storing its verification hash.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventDescription: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRegulatoryRule = defineCreateObjectAction({
  objectType: objSeihoRegulatoryRule,
  apiName: "deactivate-regulatory-rule",
  displayName: "Deactivate Regulatory Rule",
  description: "Deactivates a regulatory rule, marking it as no longer in force and logging the deactivation event.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
