# Cryptography and Encryption Policy Template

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

This policy defines how {{COMPANY_NAME}} uses cryptography to protect the confidentiality, integrity and authenticity of information, and how cryptographic keys and secrets are managed.

## 2. Scope

This policy applies to all systems, applications, devices and data of {{COMPANY_NAME}}, including data in transit, data at rest, backups, endpoints, and secrets such as API keys, tokens and certificates.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy, approves cryptographic standards and oversees key management. |
| Engineering leads | Implement encryption and key management in the systems they own. |
| All personnel | Protect secrets and encrypted devices and never share keys or credentials. |

## 4. Policy statements

### 4.1 Approved cryptography

- {{COMPANY_NAME}} shall use well-established, industry-standard cryptographic algorithms and protocols, and shall not use deprecated algorithms such as MD5 or SHA-1 for security purposes, or SSL and TLS versions earlier than TLS 1.2.
- Cryptographic functions shall be provided by maintained, widely used libraries. Personnel shall not design their own cryptographic algorithms.

### 4.2 Data in transit

- Data transmitted over public networks shall be encrypted using TLS 1.2 or higher.
- Internal service-to-service traffic carrying confidential or restricted data shall be encrypted where it leaves a trusted boundary.
- Public websites and APIs shall redirect HTTP to HTTPS and use HSTS where supported.

### 4.3 Data at rest

- Customer data, backups and confidential data shall be encrypted at rest using AES-256 or an equivalent approved algorithm, using the encryption provided by {{CLOUD_PROVIDER}} or the database platform.
- Laptops, mobile devices and removable media shall use full-disk encryption.

### 4.4 Key management

- Encryption keys shall be managed through {{KMS_PROVIDER}} or an equivalent managed key service where available.
- Keys shall be accessible only to the services and people that need them, and access shall be logged.
- Keys shall be rotated according to the schedule of the key management service or at least {{KEY_ROTATION_PERIOD}}, and immediately if compromise is suspected.
- Keys shall not be stored in source code, configuration files committed to repositories, or tickets.

### 4.5 Secrets

- Application secrets shall be stored in {{SECRETS_MANAGER}} and injected at runtime.
- Secret scanning shall run on code repositories, and any exposed secret shall be revoked and rotated.

### 4.6 Certificates

- TLS certificates shall be tracked with owners and expiry dates and renewed before expiry, automatically where possible.

## 5. Procedures checklist

- [ ] Confirm TLS 1.2+ on all public endpoints and disable older protocols.
- [ ] Confirm encryption at rest for databases, object storage and backups.
- [ ] Confirm full-disk encryption on all work devices.
- [ ] Move secrets into {{SECRETS_MANAGER}} and enable secret scanning.
- [ ] List keys and certificates with owners and expiry dates.
- [ ] Document key rotation.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.1 | Logical access security including encryption |
| SOC 2 | CC6.7 | Restriction and protection of information during transmission and movement |
| ISO 27001:2022 | A.8.24 | Use of cryptography |
| ISO 27001:2022 | A.5.14 | Information transfer |
| ISO 27001:2022 | A.8.1 | User endpoint devices |
| GDPR | Art. 32(1)(a) | Encryption of personal data |
| DPDP Act 2023 | s.8(5); Rules 2025, Rule 6 | Reasonable security safeguards, such as encryption |

## 7. Review cadence

Reviewed at least annually, and when cryptographic standards or guidance change. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/cryptography-encryption-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
