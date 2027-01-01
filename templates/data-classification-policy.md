# Data Classification Policy Template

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

This policy defines how {{COMPANY_NAME}} classifies information according to its sensitivity and the impact of its unauthorised disclosure, and the handling rules for each level.

## 2. Scope

This policy applies to all information created, received, stored or processed by {{COMPANY_NAME}}, in any form, including customer data, employee data, source code, financial information and communications.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy and maintains the classification scheme. |
| Data owners | Classify the information they are responsible for and approve access to it. |
| All personnel | Handle information according to its classification. |

## 4. Policy statements

### 4.1 Classification levels

- {{COMPANY_NAME}} shall classify information into four levels: Public, Internal, Confidential and Restricted.
- Public: information approved for release outside the company, such as marketing material and public documentation.
- Internal: information intended for personnel, such as internal policies and meeting notes, whose disclosure would cause limited harm.
- Confidential: information whose disclosure could harm the company or its customers, such as source code, contracts, financial data and employee records.
- Restricted: the most sensitive information, such as customer production data, credentials, encryption keys and regulated personal data, whose disclosure could cause serious harm.

### 4.2 Classification and labelling

- The creator or data owner shall classify information when it is created or received. Information that is not classified shall be treated as Confidential until classified.
- Documents and data stores containing Confidential or Restricted information shall be labelled where practical, for example in the file name, header or resource tag.
- Data stores holding customer data shall be identified and recorded in the asset inventory.

### 4.3 Handling

- Restricted information shall be encrypted in transit and at rest, accessible only to named personnel with a business need, and never stored on personal devices or personal accounts.
- Confidential information shall be shared only with personnel and approved third parties who need it, using approved tools.
- Customer data shall not be used in development or test environments unless it has been anonymised or its use has been approved by {{SECURITY_OWNER}}.
- Information shall be disposed of securely at the end of its retention period, in line with the Data Retention and Deletion Policy.

## 5. Procedures checklist

- [ ] Adopt the four classification levels.
- [ ] Classify existing data stores and record them in the asset inventory.
- [ ] Apply handling rules to storage locations and sharing tools.
- [ ] Check that production customer data is not copied into test environments.
- [ ] Train personnel on the classification levels.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | C1.1 | Identification and maintenance of confidential information |
| SOC 2 | CC6.1 | Logical access security over protected information assets |
| ISO 27001:2022 | A.5.12 | Classification of information |
| ISO 27001:2022 | A.5.13 | Labelling of information |
| ISO 27001:2022 | A.5.10 | Acceptable use of information and other associated assets |
| ISO 27001:2022 | A.8.11 | Data masking |
| ISO 27001:2022 | A.8.33 | Test information |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/data-classification-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
