# Data Retention and Deletion Policy Template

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

This policy defines how long {{COMPANY_NAME}} keeps different types of data, and how data is securely deleted when it is no longer needed or when deletion is required by law, contract or request.

## 2. Scope

This policy applies to all data held by {{COMPANY_NAME}}, including customer data processed on behalf of customers, account data, personal data of users and personnel, logs, backups and records held by vendors.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{PRIVACY_OWNER}} | Owns this policy, maintains the retention schedule and handles erasure requests. |
| {{SECURITY_OWNER}} | Ensures deletion is carried out securely in systems and backups. |
| Data owners | Apply retention periods to the data they own. |

## 4. Policy statements

### 4.1 Retention principles

- {{COMPANY_NAME}} shall keep personal data only for as long as it is needed for the purpose for which it was collected, or as required by law or contract.
- {{COMPANY_NAME}} shall maintain a retention schedule in {{RETENTION_SCHEDULE_LOCATION}} listing each data type, its purpose, its retention period and the legal or business reason.

### 4.2 Customer data

- Customer data processed on behalf of a customer shall be retained and deleted according to the customer agreement and the customer's instructions.
- When a customer account is closed, customer data shall be deleted or returned within {{CUSTOMER_DATA_DELETION_DAYS}} days, unless the law requires otherwise.
- Data in backups shall expire through the normal backup rotation within {{BACKUP_RETENTION_PERIOD}}, and deleted data shall not be restored into production without re-applying the deletion.

### 4.3 Deletion on request or when purpose ends

- Where an individual asks for erasure of their personal data and no legal ground requires keeping it, {{COMPANY_NAME}} shall erase it, and where it acts as a processor, forward the request to the customer.
- Where {{COMPANY_NAME}} is a Data Fiduciary under India's DPDP Act, it shall erase personal data when consent is withdrawn or the specified purpose is no longer served, unless retention is required by law, and shall cause its processors to erase it.

### 4.4 Secure deletion

- Deletion shall use methods appropriate to the media, such as cryptographic erasure, secure deletion functions of the cloud platform, or physical destruction of media.
- Deletion of Restricted data shall be recorded.

### 4.5 Legal holds

- If data is subject to a legal hold, litigation or investigation, deletion shall be suspended for that data until the hold is released.

## 5. Procedures checklist

- [ ] List all data types and where they are stored, including vendors.
- [ ] Set a retention period and reason for each data type.
- [ ] Configure automatic deletion or expiry where possible.
- [ ] Define the process for erasure requests and customer offboarding.
- [ ] Confirm backup rotation periods.
- [ ] Record deletions of Restricted data.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | C1.2 | Disposal of confidential information |
| SOC 2 | P4.2 | Retention of personal information consistent with objectives |
| SOC 2 | P4.3 | Secure disposal of personal information |
| ISO 27001:2022 | A.5.33 | Protection of records |
| ISO 27001:2022 | A.8.10 | Information deletion |
| ISO 27001:2022 | A.7.14 | Secure disposal or re-use of equipment |
| GDPR | Art. 5(1)(e), Art. 17 | Storage limitation; right to erasure |
| DPDP Act 2023 | s.8(7), s.12; Rules 2025, Rule 8 | Erasure when consent is withdrawn or purpose served; right to erasure |

## 7. Review cadence

Reviewed at least annually, and when laws, contracts or data types change. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/data-retention-deletion-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
