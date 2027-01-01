# Vendor and Third-Party Risk Management Policy Template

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

This policy defines how {{COMPANY_NAME}} manages information security risks from vendors, suppliers and other third parties that access, store or process its data or support its services.

## 2. Scope

This policy applies to all third parties that provide services to {{COMPANY_NAME}}, including cloud providers, SaaS tools, contractors, payment providers and subprocessors.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy, performs or reviews vendor security assessments and maintains the vendor register. |
| Vendor owners | The internal owner of each vendor relationship, responsible for requesting reviews and monitoring performance. |
| {{EXECUTIVE_SPONSOR}} | Approves high-risk vendors and any accepted vendor risks. |

## 4. Policy statements

### 4.1 Vendor register and tiering

- {{COMPANY_NAME}} shall maintain a vendor register listing each vendor, its owner, the services provided, the data it can access and its risk tier.
- Vendors shall be tiered by risk, based on the sensitivity of data they access, their importance to the service and the impact of their failure.

### 4.2 Due diligence

- Before a vendor is approved to access confidential or restricted data or support production, a security review shall be completed, which may include reviewing its SOC 2 report, ISO 27001 certificate, penetration test summary, security documentation or a completed questionnaire.
- Privacy terms shall be reviewed for vendors that process personal data, including whether a data processing agreement is needed.
- New vendors shall not be used for company or customer data until approved.

### 4.3 Contracts

- Contracts with vendors that access confidential or restricted data shall include confidentiality, security, breach notification and data return or deletion obligations.
- Vendors that process personal data on behalf of {{COMPANY_NAME}} shall be bound by a data processing agreement where required by law.

### 4.4 Monitoring and offboarding

- Critical and high-risk vendors shall be reviewed at least annually, including their latest assurance reports.
- When a vendor relationship ends, access shall be removed and data returned or deleted, with confirmation recorded.

## 5. Procedures checklist

- [ ] Build the vendor register.
- [ ] Assign a risk tier and internal owner to each vendor.
- [ ] Collect assurance reports for critical vendors.
- [ ] Sign DPAs with vendors that process personal data.
- [ ] Schedule annual reviews of critical vendors.
- [ ] Add vendor offboarding steps.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC9.2 | Assessment and management of risks associated with vendors and business partners |
| SOC 2 | CC2.3 | Communication with external parties |
| ISO 27001:2022 | A.5.19 | Information security in supplier relationships |
| ISO 27001:2022 | A.5.20 | Addressing information security within supplier agreements |
| ISO 27001:2022 | A.5.21 | Managing information security in the ICT supply chain |
| ISO 27001:2022 | A.5.22 | Monitoring, review and change management of supplier services |
| ISO 27001:2022 | A.5.23 | Information security for use of cloud services |
| GDPR | Art. 28 | Processor obligations and contracts |
| DPDP Act 2023 | s.8(1), s.8(2) | Responsibility for processing by processors; engaging processors under a valid contract |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/vendor-third-party-risk-management-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
