# Information Security Policy Template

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

This policy sets out how {{COMPANY_NAME}} protects the confidentiality, integrity and availability of the information it holds, including customer data, employee data and its own business information. It defines the security objectives of {{COMPANY_NAME}}, who is accountable for meeting them, and the framework of supporting policies that put them into practice.

## 2. Scope

This policy applies to all employees, founders, contractors, interns and temporary staff of {{COMPANY_NAME}} ("personnel"), and to any third party that accesses {{COMPANY_NAME}} systems or data. It covers all information, in any form, that {{COMPANY_NAME}} creates, receives, stores, processes or transmits, and all systems used to do so, including cloud services, endpoints and source code repositories.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{EXECUTIVE_SPONSOR}} (e.g. CEO or CTO) | Approves this policy, provides resources for the security program and reviews security performance at least annually. |
| {{SECURITY_OWNER}} (Security Lead) | Owns the security program, maintains this policy and the supporting policies, tracks risks and reports to leadership. |
| Engineering and Operations leads | Implement technical controls for the systems they own and make sure changes follow the Change Management Policy. |
| All personnel | Follow this policy and the supporting policies, complete security training, and report suspected incidents without delay. |

## 4. Policy statements

### 4.1 Leadership and governance

- {{COMPANY_NAME}} shall maintain an information security program that is proportionate to the size of the company, the sensitivity of the data it handles and the risks it faces.
- Leadership shall approve this policy and review the security program at least {{REVIEW_FREQUENCY}}, and after any significant incident or material change to the business.
- Security objectives shall be documented, measurable where practical, and communicated to all personnel.

### 4.2 Supporting policies

- {{SECURITY_OWNER}} shall maintain a set of supporting policies covering, at minimum, access control, acceptable use, asset management, data classification, cryptography, logging and monitoring, vulnerability management, secure development, change management, incident response, business continuity, backup, vendor risk, human resources security and privacy.
- Each supporting policy shall name an owner and be reviewed at least annually.

### 4.3 Risk management

- {{COMPANY_NAME}} shall identify, assess and treat information security risks using the method described in the Risk Assessment Policy, and shall keep a risk register.
- Risk treatment decisions shall be recorded, including any risk that leadership chooses to accept, together with the name of the person who accepted it.

### 4.4 Legal, regulatory and contractual obligations

- {{COMPANY_NAME}} shall identify the laws, regulations and contracts that apply to its information, including, where relevant, the EU and UK GDPR, India's Digital Personal Data Protection Act, 2023, and customer data processing agreements, and shall record them in a register.
- Where {{COMPANY_NAME}} processes personal data on behalf of customers, it shall implement reasonable security safeguards to protect that data, as required by applicable law and contract.

### 4.5 Awareness and compliance

- All personnel shall read and acknowledge this policy when they join and after each major revision.
- Personnel shall complete security awareness training at onboarding and at least annually.
- Violations of this policy may lead to disciplinary action, up to and including termination of employment or contract, in line with the disciplinary process.

### 4.6 Continual improvement

- {{SECURITY_OWNER}} shall track security metrics such as open vulnerabilities, incidents, training completion and access review completion, and report them to leadership.
- Lessons learned from incidents, audits and customer security reviews shall be used to improve the program.

## 5. Procedures checklist

- [ ] Appoint {{SECURITY_OWNER}} and {{EXECUTIVE_SPONSOR}} and record their responsibilities.
- [ ] List the laws, regulations and customer contracts that apply to your data.
- [ ] Create the risk register and complete the first risk assessment.
- [ ] Adopt the supporting policies listed in this policy and assign an owner to each.
- [ ] Have every team member read and acknowledge the policy.
- [ ] Schedule the annual management review in the calendar.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC1.1 | Commitment to integrity and ethical values |
| SOC 2 | CC1.3 | Management establishes structures, reporting lines and authorities |
| SOC 2 | CC2.2 | Internal communication of objectives and responsibilities for internal control |
| SOC 2 | CC5.3 | Deploys control activities through policies and procedures |
| ISO 27001:2022 | A.5.1 | Policies for information security |
| ISO 27001:2022 | A.5.2 | Information security roles and responsibilities |
| ISO 27001:2022 | A.5.4 | Management responsibilities |
| ISO 27001:2022 | A.5.31 | Legal, statutory, regulatory and contractual requirements |
| ISO 27001:2022 | A.5.36 | Compliance with policies, rules and standards for information security |
| GDPR | Art. 24, Art. 32 | Responsibility of the controller; security of processing |
| DPDP Act 2023 | s.8(4), s.8(5) | Technical and organisational measures; reasonable security safeguards |

## 7. Review cadence

Reviewed at least annually, and after any significant security incident, audit finding or major change to the business or its systems. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/information-security-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
