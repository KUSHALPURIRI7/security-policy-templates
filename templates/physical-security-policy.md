# Physical Security Policy Template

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

This policy defines how {{COMPANY_NAME}} protects its offices, equipment and physical media against unauthorised access, damage, loss and theft.

## 2. Scope

This policy applies to offices and other premises used by {{COMPANY_NAME}}, to equipment owned or used by {{COMPANY_NAME}}, and to devices used outside the office. Production infrastructure hosted by {{CLOUD_PROVIDER}} is protected by that provider's physical controls, which are reviewed under the Vendor and Third-Party Risk Management Policy.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy and reviews physical security measures. |
| Office manager | Manages keys, access cards, visitors and office security systems. |
| All personnel | Protect equipment and follow visitor and clear desk rules. |

## 4. Policy statements

### 4.1 Premises

- Offices shall be protected by locked entry points, and access shall be limited to authorised personnel using keys, access cards or equivalent.
- Visitors shall sign in, be escorted where appropriate and return visitor badges when leaving.
- Keys and access cards shall be tracked, and access removed when a person leaves.

### 4.2 Equipment

- Equipment holding company or customer data shall be sited and protected to reduce risks of theft, damage and unauthorised access.
- Personnel shall follow a clear desk and clear screen practice: screens locked when unattended and sensitive documents stored away.
- Devices taken off premises shall be protected in line with the Remote Work Policy.

### 4.3 Cloud infrastructure

- {{COMPANY_NAME}} shall rely on {{CLOUD_PROVIDER}} for physical security of hosted infrastructure and shall review the provider's assurance reports at least annually.

### 4.4 Disposal

- Equipment and media shall be securely wiped or destroyed before disposal or reuse.

### 4.5 Environmental threats

- Equipment kept on premises shall be protected against environmental threats such as fire, water and power failure, as appropriate to the location.

## 5. Procedures checklist

- [ ] List premises and who has access.
- [ ] Track keys and access cards.
- [ ] Set visitor sign-in rules.
- [ ] Adopt clear desk and clear screen practice.
- [ ] Collect cloud provider assurance reports.
- [ ] Define secure disposal for devices.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.4 | Restriction of physical access to facilities and protected information assets |
| SOC 2 | CC6.5 | Discontinuation of protections over physical assets and removal of data |
| ISO 27001:2022 | A.7.1 | Physical security perimeters |
| ISO 27001:2022 | A.7.2 | Physical entry |
| ISO 27001:2022 | A.7.3 | Securing offices, rooms and facilities |
| ISO 27001:2022 | A.7.4 | Physical security monitoring |
| ISO 27001:2022 | A.7.7 | Clear desk and clear screen |
| ISO 27001:2022 | A.7.9 | Security of assets off-premises |
| ISO 27001:2022 | A.7.14 | Secure disposal or re-use of equipment |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/physical-security-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
