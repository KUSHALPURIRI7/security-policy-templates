# Change Management Policy Template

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

This policy defines how {{COMPANY_NAME}} manages changes to its production systems so that changes are authorised, tested and traceable, and do not introduce security weaknesses or unplanned downtime.

## 2. Scope

This policy applies to all changes to production application code, infrastructure, databases, configurations, network rules and security settings of {{COMPANY_NAME}}, whether made by personnel or by automated systems.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| Engineering leads | Own this policy for their systems and approve significant or high-risk changes. |
| Developers | Submit changes through pull requests, add tests and respond to review comments. |
| Reviewers | Review changes for correctness, security and impact before approval. |
| {{SECURITY_OWNER}} | Reviews changes that affect security controls. |

## 4. Policy statements

### 4.1 Change process

- All production changes shall be recorded in {{VERSION_CONTROL_SYSTEM}} or {{TICKETING_SYSTEM}}, including what changed, who made it, who approved it and when it was deployed.
- Code changes shall be submitted as pull requests and reviewed and approved by at least one person other than the author before merging.
- Changes shall be tested, including automated tests in {{CI_SYSTEM}}, before deployment to production.
- Production deployments shall be automated through the CI/CD pipeline wherever practical. Direct changes to production shall be treated as emergency changes.

### 4.2 Segregation and environments

- Development, test and production environments shall be separated.
- Where practical, the person who writes a change shall not be the only person who approves and deploys it.

### 4.3 Infrastructure changes

- Infrastructure shall be managed as code where practical, and infrastructure changes shall follow the same review and approval process as code.
- Changes to security settings, such as firewall rules, IAM policies and encryption settings, shall be reviewed by {{SECURITY_OWNER}} or a designated engineer.

### 4.4 Emergency changes

- Emergency changes needed to fix an outage or security issue may be deployed with approval from {{EMERGENCY_APPROVER}}, and shall be documented and reviewed afterwards within {{EMERGENCY_REVIEW_DAYS}} business days.

### 4.5 Rollback

- Each change shall have a way to roll back or fix forward, and deployments shall be monitored for errors after release.

## 5. Procedures checklist

- [ ] Protect the main branch: require pull requests and at least one approval.
- [ ] Run automated tests and security checks in CI.
- [ ] Separate development, staging and production.
- [ ] Record infrastructure as code where practical.
- [ ] Define the emergency change process and approver.
- [ ] Keep deployment logs as evidence.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC8.1 | Changes authorised, designed, tested, approved and implemented |
| SOC 2 | CC7.1 | Detection of configuration changes and vulnerabilities |
| ISO 27001:2022 | A.8.32 | Change management |
| ISO 27001:2022 | A.8.9 | Configuration management |
| ISO 27001:2022 | A.8.19 | Installation of software on operational systems |
| ISO 27001:2022 | A.8.31 | Separation of development, test and production environments |
| ISO 27001:2022 | A.5.3 | Segregation of duties |

## 7. Review cadence

Reviewed at least annually, and after any incident caused by a change. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/change-management-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
