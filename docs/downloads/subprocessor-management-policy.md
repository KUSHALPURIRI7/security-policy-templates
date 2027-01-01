# Subprocessor Management Policy Template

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

This policy defines how {{COMPANY_NAME}} selects, engages, discloses and monitors subprocessors that process customer personal data on its behalf, so that customers' data receives equivalent protection throughout the processing chain.

## 2. Scope

This policy applies to all third parties engaged by {{COMPANY_NAME}} to process personal data on behalf of its customers, including cloud hosting, email delivery, analytics, support and AI providers.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{PRIVACY_OWNER}} | Owns this policy, maintains the public subprocessor list and manages customer notices. |
| {{SECURITY_OWNER}} | Performs security due diligence on subprocessors. |
| Vendor owners | Monitor subprocessor performance and report changes. |

## 4. Policy statements

### 4.1 Definition and register

- A subprocessor is a third party engaged by {{COMPANY_NAME}} to process personal data on behalf of a customer.
- {{COMPANY_NAME}} shall maintain a register of subprocessors, including the service provided, the data processed, processing locations and the date of the last review.

### 4.2 Due diligence and contracts

- Before engaging a subprocessor, {{COMPANY_NAME}} shall assess its security and privacy practices.
- Each subprocessor shall be bound by a written agreement imposing data protection obligations no less protective than those {{COMPANY_NAME}} owes its customers, including confidentiality, security, breach notification and deletion or return of data.

### 4.3 Authorisation and notice

- {{COMPANY_NAME}} shall engage subprocessors only as permitted by its customer agreements.
- Customers shall be given notice of intended changes to subprocessors at least {{SUBPROCESSOR_NOTICE_DAYS}} days in advance, with an opportunity to object as agreed in the data processing agreement.
- Customers may subscribe to subprocessor change notifications at {{SUBPROCESSOR_UPDATES_URL}}.

### 4.4 Transparency

- {{COMPANY_NAME}} shall publish and keep up to date a list of subprocessors at {{SUBPROCESSOR_LIST_URL}}.

### 4.5 Monitoring and responsibility

- Subprocessors shall be reviewed at least annually.
- {{COMPANY_NAME}} remains responsible to its customers for the performance of its subprocessors' obligations.

## 5. Procedures checklist

- [ ] Identify every vendor that processes customer personal data.
- [ ] Sign DPAs with each subprocessor.
- [ ] Publish the subprocessor list.
- [ ] Set up a way for customers to subscribe to changes.
- [ ] Check notice periods in customer DPAs.
- [ ] Review subprocessors annually.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC9.2 | Assessment and management of vendor and business partner risks |
| SOC 2 | P6.4 | Privacy commitments from vendors and third parties with access to personal information |
| SOC 2 | P6.5 | Vendor commitments to notify of unauthorised disclosures |
| ISO 27001:2022 | A.5.19 | Information security in supplier relationships |
| ISO 27001:2022 | A.5.20 | Addressing information security within supplier agreements |
| ISO 27001:2022 | A.5.21 | Managing information security in the ICT supply chain |
| ISO 27001:2022 | A.5.22 | Monitoring, review and change management of supplier services |
| ISO 27001:2022 | A.5.23 | Information security for use of cloud services |
| GDPR | Art. 28(2), Art. 28(4) | Authorisation for engaging subprocessors; flow-down of obligations |
| DPDP Act 2023 | s.8(1), s.8(2) | Responsibility for processing by Data Processors; engagement under a valid contract |

## 7. Review cadence

Reviewed at least annually, and whenever a subprocessor is added or removed. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/subprocessor-management-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
