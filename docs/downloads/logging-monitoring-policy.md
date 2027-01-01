# Logging and Monitoring Policy Template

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

This policy defines how {{COMPANY_NAME}} records, protects, retains and monitors logs so that security events and incidents can be detected, investigated and evidenced.

## 2. Scope

This policy applies to production systems, cloud accounts, identity providers, databases, applications, network services and security tools of {{COMPANY_NAME}}.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy, defines alerting rules and reviews monitoring coverage. |
| Engineering and operations leads | Configure logging and respond to alerts for the systems they own. |

## 4. Policy statements

### 4.1 Logging

- {{COMPANY_NAME}} shall enable logging for authentication events, privilege changes, administrative actions, access to Restricted data where supported, security tool alerts and changes to logging configuration.
- Logs shall include enough information to identify who did what, when and from where, and shall not contain passwords, secrets or unnecessary personal data.
- System clocks shall be synchronised to a reliable time source.

### 4.2 Protection and retention

- Logs shall be stored centrally in {{LOG_PLATFORM}} and protected against unauthorised access, modification and deletion.
- Access to logs shall be limited to personnel who need it.
- Logs shall be retained for at least {{LOG_RETENTION_PERIOD}}, or longer where required by law or contract.

### 4.3 Monitoring

- Monitoring and alerting shall be configured for security-relevant events such as repeated failed logins, privilege escalation, disabling of security controls, unusual data access and infrastructure changes.
- Alerts shall be routed to {{ALERT_CHANNEL}} and triaged within {{ALERT_RESPONSE_TIME}}.
- Confirmed security events shall be handled under the Incident Response Policy.
- Availability and performance of production services shall be monitored, with alerts for outages.

## 5. Procedures checklist

- [ ] Enable audit logs in the cloud provider and identity provider.
- [ ] Send logs to a central, access-controlled location.
- [ ] Set log retention.
- [ ] Configure alerts for key security events.
- [ ] Define who triages alerts and how quickly.
- [ ] Check that logs do not contain secrets.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC7.2 | Monitoring of system components for anomalies |
| SOC 2 | CC7.3 | Evaluation of security events |
| SOC 2 | CC4.1 | Ongoing and separate evaluations |
| ISO 27001:2022 | A.8.15 | Logging |
| ISO 27001:2022 | A.8.16 | Monitoring activities |
| ISO 27001:2022 | A.8.17 | Clock synchronization |
| GDPR | Art. 32 | Security of processing |
| DPDP Act 2023 | s.8(5); Rules 2025, Rule 6 | Reasonable security safeguards, including logging and monitoring |

## 7. Review cadence

Reviewed at least annually. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/logging-monitoring-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
