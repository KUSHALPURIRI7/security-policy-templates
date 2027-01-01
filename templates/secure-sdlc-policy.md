# Secure Software Development Life Cycle Policy Template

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

This policy defines how {{COMPANY_NAME}} builds security into each stage of software development, from requirements and design to coding, testing, release and maintenance.

## 2. Scope

This policy applies to all software developed, maintained or procured by {{COMPANY_NAME}}, including web applications, APIs, mobile apps, infrastructure code and internal tools that handle company or customer data, and to outsourced development.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| Engineering leads | Own this policy and make sure development follows it. |
| Developers | Follow secure coding practices, write tests and fix security findings. |
| Reviewers | Review code for security issues before merge. |
| {{SECURITY_OWNER}} | Defines security requirements, reviews high-risk designs and tracks security findings. |

## 4. Policy statements

### 4.1 Requirements and design

- Security requirements shall be considered for new features and significant changes, including authentication, authorisation, data protection and logging.
- High-risk changes, such as new authentication flows, payment handling or processing of sensitive personal data, shall receive a security design review or threat model.

### 4.2 Secure coding

- Developers shall follow secure coding practices based on recognised guidance such as the OWASP Top 10, including input validation, output encoding, safe database queries, proper access checks and safe error handling.
- Secrets shall never be committed to source code.
- Developers shall receive secure coding training at least annually.

### 4.3 Code review and testing

- All code changes shall be reviewed by someone other than the author before merging, in line with the Change Management Policy.
- Automated security checks, such as static analysis, dependency scanning and secret scanning, shall run in {{CI_SYSTEM}}.
- Security findings shall be fixed according to the Vulnerability and Patch Management Policy.

### 4.4 Environments and test data

- Development, test and production environments shall be separated.
- Production customer data shall not be used for testing unless it is anonymised or the use is approved by {{SECURITY_OWNER}}.
- Access to source code repositories shall be limited to personnel who need it and protected with MFA.

### 4.5 Outsourced development

- Outsourced development shall follow this policy, and contracts shall include security and intellectual property requirements.

## 5. Procedures checklist

- [ ] Document secure coding guidelines.
- [ ] Enable code review on protected branches.
- [ ] Enable SAST, dependency and secret scanning in CI.
- [ ] Separate development, staging and production.
- [ ] Remove production data from test environments.
- [ ] Train developers on secure coding annually.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC8.1 | Changes authorised, designed, developed, tested, approved and implemented |
| SOC 2 | CC7.1 | Detection of vulnerabilities |
| ISO 27001:2022 | A.8.25 | Secure development life cycle |
| ISO 27001:2022 | A.8.26 | Application security requirements |
| ISO 27001:2022 | A.8.27 | Secure system architecture and engineering principles |
| ISO 27001:2022 | A.8.28 | Secure coding |
| ISO 27001:2022 | A.8.29 | Security testing in development and acceptance |
| ISO 27001:2022 | A.8.30 | Outsourced development |
| ISO 27001:2022 | A.8.31 | Separation of development, test and production environments |
| ISO 27001:2022 | A.8.4 | Access to source code |
| ISO 27001:2022 | A.8.33 | Test information |
| GDPR | Art. 25 | Data protection by design and by default |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/secure-sdlc-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
