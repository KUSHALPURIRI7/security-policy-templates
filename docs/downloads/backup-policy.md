# Backup Policy Template

> **Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.**

| Field | Value |
|---|---|
| Company | {{COMPANY_NAME}} |
| Document owner | {{POLICY_OWNER}} |
| Approved by | {{APPROVER_NAME}}, {{APPROVER_TITLE}} |
| Version | 1.0 |
| Effective date | {{EFFECTIVE_DATE}} |
| Next review | {{NEXT_REVIEW_DATE}} |
| Classification | Internal |

Replace every placeholder written like {{PLACEHOLDER}} with your own details, then delete any statements that do not apply to you.

## 1. Purpose

This policy defines how {{COMPANY_NAME}} backs up its data and systems so that information can be recovered after loss, corruption, deletion or attack.

## 2. Scope

This policy applies to production databases, file and object storage, configuration, infrastructure code and other data needed to operate {{COMPANY_NAME}} services.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy and reviews backup and restore results. |
| Engineering leads | Configure backups for the systems they own and perform restore tests. |

## 4. Policy statements

### 4.1 Backup requirements

- Production data shall be backed up automatically at least {{BACKUP_FREQUENCY}}.
- Backup frequency shall meet the recovery point objective (RPO) defined for each system in the Business Continuity and Disaster Recovery Policy.
- Critical configuration and infrastructure code shall be stored in version control.

### 4.2 Protection

- Backups shall be encrypted in transit and at rest.
- Backups shall be stored separately from production, for example in a different account, project or region, and protected against deletion by ransomware or compromised credentials.
- Access to backups shall be limited to authorised personnel and logged.

### 4.3 Retention

- Backups shall be retained for {{BACKUP_RETENTION_PERIOD}}, in line with the Data Retention and Deletion Policy.

### 4.4 Testing

- Restores shall be tested at least {{RESTORE_TEST_FREQUENCY}} by restoring data to an isolated environment and checking completeness.
- Backup jobs shall be monitored, and failures alerted to {{ALERT_CHANNEL}} and resolved promptly.
- Test results shall be recorded.

## 5. Procedures checklist

- [ ] List systems and data that need backups.
- [ ] Enable automated backups and point-in-time recovery where available.
- [ ] Confirm backup encryption and separate storage.
- [ ] Set retention.
- [ ] Monitor backup failures.
- [ ] Run and record restore tests.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | A1.2 | Backup and recovery infrastructure to meet availability objectives |
| SOC 2 | A1.3 | Recovery plan procedures tested |
| ISO 27001:2022 | A.8.13 | Information backup |
| ISO 27001:2022 | A.8.14 | Redundancy of information processing facilities |
| ISO 27001:2022 | A.5.30 | ICT readiness for business continuity |
| GDPR | Art. 32(1)(c) | Ability to restore availability and access to personal data |
| DPDP Act 2023 | s.8(5); Rules 2025, Rule 6 | Reasonable security safeguards, including backups |

## 7. Review cadence

Reviewed at least annually, and after any failed restore or data loss. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/backup-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
