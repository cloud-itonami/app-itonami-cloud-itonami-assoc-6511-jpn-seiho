export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6511-jpn-seiho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-65-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liajseihorulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6511JpnSe" as const;
export const ONTOLOGY_DISPLAY_NAME = "LIAJ Seiho Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Life Insurance Association of Japan (生命保険協会) industry self-regulatory rule catalog aligned to ISIC 6511, governing rule lifecycle, member obligations, and compliance audit trails." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/liaj-seiho-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeihoRegulatoryRule": "ruleId",
  "SeihoMemberOrganization": "memberId",
  "SeihoComplianceObligation": "obligationId",
  "SeihoAuditLedgerEntry": "ledgerEntryId",
  "SeihoRuleRevision": "revisionId",
  "SeihoSanctionRecord": "sanctionId"
} as const;
export const ACTION_BINDINGS = {
  "publish-rule-revision": {
    "objectType": "SeihoRuleRevision",
    "primaryKey": "revisionId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "SeihoComplianceObligation",
    "primaryKey": "obligationId"
  },
  "impose-member-sanction": {
    "objectType": "SeihoSanctionRecord",
    "primaryKey": "sanctionId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "SeihoAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "deactivate-regulatory-rule": {
    "objectType": "SeihoRegulatoryRule",
    "primaryKey": "ruleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
