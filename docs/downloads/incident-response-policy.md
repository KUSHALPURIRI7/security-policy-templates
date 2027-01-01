# Incident Response Policy Template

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

This policy defines how {{COMPANY_NAME}} prepares for, detects, responds to and learns from information security incidents, to limit harm to customers, individuals and the company.

## 2. Scope

This policy applies to all suspected or confirmed security incidents affecting {{COMPANY_NAME}} systems, data or personnel, including incidents at vendors that affect {{COMPANY_NAME}}.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| Incident commander ({{SECURITY_OWNER}} or delegate) | Leads the response, sets severity, coordinates actions and decides on escalation. |
| Engineering leads | Investigate, contain and recover affected systems. |
| {{PRIVACY_OWNER}} / legal contact | Assesses notification duties to customers, individuals and regulators. |
| Communications lead | Manages internal, customer and public communications. |
| All personnel | Report suspected incidents immediately to {{SECURITY_EMAIL}} or {{INCIDENT_CHANNEL}}. |

## 4. Policy statements

### 4.1 Preparation

- {{COMPANY_NAME}} shall maintain an incident response plan with contact details, severity definitions, escalation paths and runbooks for common incident types such as compromised accounts, malware, data exposure and ransomware.
- Personnel shall be told how to report security events, and reports shall be possible at any time.

### 4.2 Severity

- Incidents shall be classified by severity. For example: Critical (confirmed exposure of customer data or major outage), High (compromise of a production system or privileged account), Medium (limited impact contained quickly) and Low (suspicious activity with no confirmed impact).

### 4.3 Response

- Reported events shall be assessed and, where confirmed as incidents, recorded in the incident log with times, actions and decisions.
- The response team shall contain the incident, eradicate the cause, recover affected systems and verify normal operation.
- Evidence shall be collected and preserved in a way that protects its integrity, in case it is needed for legal, regulatory or customer purposes.
- Where a personal data breach is suspected, the Breach Notification Policy shall be followed.

### 4.4 Communication

- Customers affected by an incident shall be informed in line with contractual commitments and applicable law.
- Only {{COMMUNICATIONS_LEAD}} or {{EXECUTIVE_SPONSOR}} shall make external statements about an incident.

### 4.5 Learning

- A post-incident review shall be held within {{POST_INCIDENT_REVIEW_DAYS}} business days of closing a High or Critical incident, and lessons and actions shall be recorded and tracked.
- The incident response plan shall be tested at least annually, for example through a tabletop exercise.

## 5. Procedures checklist

- [ ] Write the incident response plan and severity definitions.
- [ ] Set up {{INCIDENT_CHANNEL}} and {{SECURITY_EMAIL}} for reports.
- [ ] Name the incident commander and backups.
- [ ] Prepare an incident log template.
- [ ] Link to the Breach Notification Policy for personal data breaches.
- [ ] Run an annual tabletop exercise.
- [ ] Hold post-incident reviews and track actions.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC7.3 | Evaluation of security events to determine whether they are incidents |
| SOC 2 | CC7.4 | Response to identified security incidents |
| SOC 2 | CC7.5 | Recovery from identified security incidents |
| SOC 2 | CC2.3 | Communication with external parties |
| ISO 27001:2022 | A.5.24 | Information security incident management planning and preparation |
| ISO 27001:2022 | A.5.25 | Assessment and decision on information security events |
| ISO 27001:2022 | A.5.26 | Response to information security incidents |
| ISO 27001:2022 | A.5.27 | Learning from information security incidents |
| ISO 27001:2022 | A.5.28 | Collection of evidence |
| ISO 27001:2022 | A.6.8 | Information security event reporting |
| GDPR | Art. 33 | Notification of a personal data breach to the supervisory authority |
| DPDP Act 2023 | s.8(6); Rules 2025, Rule 7 | Intimation of personal data breach |

## 7. Review cadence

Reviewed at least annually, and after any High or Critical incident or test. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/incident-response-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
