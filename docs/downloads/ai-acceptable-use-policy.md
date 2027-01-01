# AI Acceptable Use and AI Data Use Policy Template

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

This policy defines how personnel of {{COMPANY_NAME}} may use artificial intelligence tools, what data may be shared with them, and how {{COMPANY_NAME}} uses data in AI features it builds, so that AI is used safely, lawfully and transparently.

## 2. Scope

This policy applies to all personnel using AI tools for work, including chat assistants, coding assistants, meeting transcription and image generation, and to AI features built into {{COMPANY_NAME}} products.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy, approves AI tools and reviews AI-related risks. |
| {{PRIVACY_OWNER}} | Assesses privacy impact of AI tools and features. |
| All personnel | Use only approved AI tools and review AI output before relying on it. |

## 4. Policy statements

### 4.1 Approved tools

- Personnel shall use only AI tools listed in {{APPROVED_AI_TOOLS_LIST}} for work.
- AI tools shall be reviewed under the Vendor and Third-Party Risk Management Policy before approval, including whether the provider trains its models on customer inputs and how it retains data.
- Personnel shall use company accounts on approved plans, not personal accounts, for work.

### 4.2 Data use

- Personnel shall not enter Restricted information, such as customer production data, credentials, encryption keys or secrets, into any AI tool unless {{SECURITY_OWNER}} has approved that tool and use in writing.
- Confidential information, including personal data, customer contracts and non-public source code, shall be entered only into approved tools whose terms protect that data.
- Personnel shall not use AI tools in ways that infringe intellectual property or violate customer agreements.

### 4.3 Human review and accountability

- Personnel are responsible for the work they produce with AI. AI output shall be reviewed for accuracy, security and bias before it is used, shared with customers or deployed.
- AI-generated code shall go through the same review, testing and security checks as other code.
- Personnel shall not rely on AI tools to make decisions with legal or similarly significant effects on individuals without human review.

### 4.4 AI features in our products

- Where {{COMPANY_NAME}} offers AI features, it shall document what data is sent to AI providers, whether it is used for training, and how long it is retained.
- Customer data shall not be used to train AI models unless the customer has agreed, and customers shall be informed of AI subprocessors through {{SUBPROCESSOR_LIST_URL}}.
- AI features shall be designed to reduce risks such as prompt injection, data leakage between customers and inaccurate output, and shall be tested before release.

### 4.5 Transparency

- {{COMPANY_NAME}} shall describe its use of AI in its privacy policy or trust documentation where required by law or expected by customers.

## 5. Procedures checklist

- [ ] List AI tools in use, including unofficial ones.
- [ ] Review and approve AI tools and record their data terms.
- [ ] Publish the approved AI tools list and data rules.
- [ ] Document AI providers used in your product and add them to the subprocessor list.
- [ ] Add AI topics to security awareness training.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.7 | Restriction of transmission, movement and removal of information |
| SOC 2 | C1.1 | Identification and maintenance of confidential information |
| SOC 2 | CC2.2 | Internal communication of responsibilities |
| ISO 27001:2022 | A.5.10 | Acceptable use of information and other associated assets |
| ISO 27001:2022 | A.5.12 | Classification of information |
| ISO 27001:2022 | A.5.34 | Privacy and protection of PII |
| ISO 27001:2022 | A.8.12 | Data leakage prevention |
| ISO 27001:2022 | A.5.19 | Information security in supplier relationships |
| GDPR | Art. 5, Art. 22, Art. 25 | Principles; automated decision-making; data protection by design |
| DPDP Act 2023 | s.8(1), s.8(5) | Responsibility for processing, including by processors; reasonable security safeguards |

## 7. Review cadence

Reviewed at least every six months, because AI tools and regulations change quickly. The document owner records each review in the version history.

## 8. Exceptions

Exceptions to this policy must be requested in writing, approved by {{SECURITY_OWNER}}, recorded with a reason and an expiry date, and reviewed at least annually.

## 9. Version history

| Version | Date | Author | Description |
|---|---|---|---|
| 0.1 | {{DRAFT_DATE}} | {{POLICY_OWNER}} | Draft created from template |
| 1.0 | {{EFFECTIVE_DATE}} | {{APPROVER_NAME}} | Approved and adopted |

---

*Not legal advice. This template is a starting point for small SaaS teams and does not create a lawyer-client relationship. Adapt it to your organisation and have it reviewed by qualified legal counsel and, where relevant, your auditor before you adopt it.*

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/ai-acceptable-use-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
