# Responsible Disclosure Policy and security.txt Template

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

This policy explains how security researchers and members of the public can report suspected vulnerabilities in {{COMPANY_NAME}} products, and how {{COMPANY_NAME}} receives, handles and responds to those reports.

## 2. Scope

This policy covers the systems listed as in scope below. It applies to good-faith security research conducted in line with this policy.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Receives reports, coordinates fixes and communicates with reporters. |
| Engineering leads | Investigate and fix reported vulnerabilities. |

## 4. Policy statements

### 4.1 How to report

- Report suspected vulnerabilities to {{SECURITY_EMAIL}}. If possible, encrypt your report using the key published at {{PGP_KEY_URL}}.
- Please include a description of the issue, steps to reproduce, the affected URL or product, and any proof of concept.
- Our security contact details are also published at {{COMPANY_WEBSITE}}/.well-known/security.txt.

### 4.2 Scope

- In scope: {{IN_SCOPE_SYSTEMS}}, for example {{COMPANY_WEBSITE}} and the {{COMPANY_NAME}} application and APIs.
- Out of scope: third-party services we use, denial-of-service testing, social engineering of our personnel or customers, physical attacks, and automated scanning that degrades service.

### 4.3 Rules of engagement

- Do not access, modify or delete data that does not belong to you. If you encounter personal data, stop and tell us.
- Do not disrupt our services or degrade the experience of other users.
- Give us reasonable time to fix an issue before disclosing it publicly.

### 4.4 Our commitments

- We will acknowledge receipt of a report within {{DISCLOSURE_ACK_DAYS}} business days.
- We will keep you informed of progress and tell you when the issue is fixed.
- We will credit reporters who wish to be named.

### 4.5 Safe harbour

- If you act in good faith and follow this policy, {{COMPANY_NAME}} will not pursue legal action against you for your research. This does not authorise actions that break laws or harm others.

### Example security.txt (RFC 9116)

Publish this file at https://{{COMPANY_DOMAIN}}/.well-known/security.txt as plain text:

```
Contact: mailto:{{SECURITY_EMAIL}}
Expires: {{SECURITY_TXT_EXPIRY_ISO8601}}
Preferred-Languages: en
Canonical: https://{{COMPANY_DOMAIN}}/.well-known/security.txt
Policy: https://{{COMPANY_DOMAIN}}/security
```

The Expires field is required by RFC 9116 and should be less than a year in the future.

## 5. Procedures checklist

- [ ] Create {{SECURITY_EMAIL}} and make sure it is monitored.
- [ ] Publish this policy at {{COMPANY_WEBSITE}}/security or a similar page.
- [ ] Publish security.txt at /.well-known/security.txt.
- [ ] Set a calendar reminder to update the Expires field in security.txt before it expires.
- [ ] Route reports into the vulnerability management process.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC2.3 | Communication with external parties on matters affecting internal control |
| SOC 2 | CC7.3 | Evaluation of security events |
| SOC 2 | CC7.4 | Response to identified security incidents |
| ISO 27001:2022 | A.5.6 | Contact with special interest groups |
| ISO 27001:2022 | A.8.8 | Management of technical vulnerabilities |
| ISO 27001:2022 | A.6.8 | Information security event reporting |
| ISO 27001:2022 | A.5.5 | Contact with authorities |

## 7. Review cadence

Reviewed at least annually, and whenever scope or contact details change. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/responsible-disclosure-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
