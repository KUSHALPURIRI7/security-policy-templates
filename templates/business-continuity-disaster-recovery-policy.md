# Business Continuity and Disaster Recovery Policy Template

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

This policy defines how {{COMPANY_NAME}} prepares for, responds to and recovers from disruptions so that critical services continue or are restored within agreed time frames, and customer commitments are met.

## 2. Scope

This policy applies to all critical business processes, production systems, data stores and personnel of {{COMPANY_NAME}}, and to the cloud providers and key vendors it depends on.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{EXECUTIVE_SPONSOR}} | Declares a disaster when needed, approves this policy and commits resources. |
| {{SECURITY_OWNER}} / continuity lead | Maintains the continuity and disaster recovery plans and organises tests. |
| Engineering leads | Restore production systems and data according to the recovery procedures. |
| Customer-facing leads | Communicate with customers during and after a disruption. |

## 4. Policy statements

### 4.1 Business impact analysis

- {{COMPANY_NAME}} shall carry out a business impact analysis at least annually to identify critical processes and systems, the impact of their loss over time, and dependencies.
- Each critical system shall have a recovery time objective (RTO) and a recovery point objective (RPO), recorded in {{BCP_DOCUMENT_LOCATION}}.

### 4.2 Plans

- {{COMPANY_NAME}} shall maintain a business continuity plan and a disaster recovery plan covering loss of a cloud region or provider, data corruption or deletion, ransomware, loss of key personnel and loss of a critical vendor.
- Recovery procedures shall be documented in enough detail that another qualified engineer can follow them.
- Contact lists for personnel, providers and key customers shall be kept up to date and stored where they remain accessible during an outage.

### 4.3 Resilience and backups

- Production systems shall be designed with redundancy appropriate to their RTO, such as multiple availability zones.
- Backups shall be taken and protected as described in the Backup Policy, and shall be stored separately from production.

### 4.4 Testing

- The disaster recovery plan shall be tested at least annually, for example by restoring a production backup to an isolated environment and measuring the time taken.
- Test results, gaps and remediation actions shall be recorded and tracked to completion.

### 4.5 During disruption

- Information security controls shall continue to operate during a disruption, or compensating measures shall be approved by {{SECURITY_OWNER}}.
- Customers shall be informed of significant service disruptions through {{STATUS_PAGE_URL}} or another agreed channel.

## 5. Procedures checklist

- [ ] Complete the business impact analysis.
- [ ] Set RTO and RPO for each critical system.
- [ ] Write the continuity and disaster recovery plans and recovery runbooks.
- [ ] Confirm backups meet the RPO and are stored separately.
- [ ] Keep emergency contact lists up to date.
- [ ] Run and document an annual recovery test.
- [ ] Fix gaps found in the test.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | A1.2 | Environmental protections, backup and recovery infrastructure |
| SOC 2 | A1.3 | Recovery plan procedures tested |
| SOC 2 | CC7.5 | Recovery from identified security incidents |
| SOC 2 | CC9.1 | Risk mitigation for business disruptions |
| ISO 27001:2022 | A.5.29 | Information security during disruption |
| ISO 27001:2022 | A.5.30 | ICT readiness for business continuity |
| ISO 27001:2022 | A.8.13 | Information backup |
| ISO 27001:2022 | A.8.14 | Redundancy of information processing facilities |
| DPDP Act 2023 | s.8(5) | Reasonable security safeguards to prevent personal data breach, including loss of availability |

## 7. Review cadence

Reviewed at least annually, and after any test, disruption or major infrastructure change. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/business-continuity-disaster-recovery-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
