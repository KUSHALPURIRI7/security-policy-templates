# Access Control Policy Template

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

This policy defines how {{COMPANY_NAME}} controls access to its systems, applications and data so that only authorised people and services can access what they need, and only for as long as they need it.

## 2. Scope

This policy applies to all personnel and third parties who access {{COMPANY_NAME}} systems, and to all accounts, including user, administrator, service and machine accounts, across production infrastructure, cloud providers, SaaS tools, source code repositories and endpoints.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy, runs access reviews and monitors privileged access. |
| System owners | Approve access requests for the systems they own and confirm access during reviews. |
| People managers | Request access for new joiners, report role changes and confirm removal when someone leaves. |
| All personnel | Use only the access they have been granted, protect their credentials and report access they no longer need. |

## 4. Policy statements

### 4.1 Principles

- Access shall be granted on the principles of least privilege and need to know: personnel receive only the access required for their current role.
- Access shall be role-based wherever the system supports it. Standard roles and their permissions shall be documented.
- Access to production systems and customer data shall be limited to personnel whose role requires it.

### 4.2 Granting and changing access

- Access requests shall be recorded in {{TICKETING_SYSTEM}} and approved by the relevant system owner or manager before access is granted.
- When a person changes role, their access shall be reviewed and any access no longer required shall be removed within {{ACCESS_CHANGE_DAYS}} business days.
- Shared accounts shall not be used. Where a shared account is unavoidable, it shall be approved by {{SECURITY_OWNER}}, its credentials stored in the company password manager, and its use logged.

### 4.3 Authentication

- Multi-factor authentication (MFA) shall be required for access to the identity provider, email, cloud consoles, source code repositories, production systems and any system holding customer data.
- Single sign-on (SSO) shall be used for business applications wherever supported.
- Authentication requirements are set out in the Password and Authentication Policy.

### 4.4 Privileged access

- Administrative privileges shall be granted only to named individuals, through separate administrator accounts where practical, and recorded in a privileged access register.
- Privileged access shall be reviewed at least quarterly.
- Service accounts and API keys shall have an owner, the minimum permissions needed, and shall be rotated at least {{KEY_ROTATION_PERIOD}} or immediately if compromise is suspected.

### 4.5 Removing access

- When a person leaves {{COMPANY_NAME}} or no longer needs access, their accounts shall be disabled or removed within {{OFFBOARDING_HOURS}} hours of their last working day, and immediately for involuntary departures.
- Access for contractors shall have an end date and be removed when the engagement ends.

### 4.6 Access reviews

- {{SECURITY_OWNER}} shall run a review of user access to critical systems at least quarterly. Reviewers shall confirm or remove each access, and the results shall be recorded.

## 5. Procedures checklist

- [ ] List all systems and name a system owner for each.
- [ ] Define standard roles and permissions.
- [ ] Turn on MFA and SSO for critical systems.
- [ ] Set up an access request and approval record in {{TICKETING_SYSTEM}}.
- [ ] Create joiner, mover and leaver checklists.
- [ ] Build a privileged access register.
- [ ] Schedule quarterly access reviews and keep evidence of each one.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.1 | Logical access security over protected information assets |
| SOC 2 | CC6.2 | Registration and authorisation of new users; removal of access |
| SOC 2 | CC6.3 | Access based on roles, least privilege and segregation of duties |
| ISO 27001:2022 | A.5.15 | Access control |
| ISO 27001:2022 | A.5.16 | Identity management |
| ISO 27001:2022 | A.5.18 | Access rights |
| ISO 27001:2022 | A.8.2 | Privileged access rights |
| ISO 27001:2022 | A.8.3 | Information access restriction |
| ISO 27001:2022 | A.8.5 | Secure authentication |
| GDPR | Art. 32 | Security of processing |
| DPDP Act 2023 | s.8(5); Rules 2025, Rule 6 | Reasonable security safeguards, including access control |

## 7. Review cadence

Reviewed at least annually, and after any incident involving unauthorised access. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/access-control-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
