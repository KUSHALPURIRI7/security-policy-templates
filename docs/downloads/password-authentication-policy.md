# Password and Authentication Policy Template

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

This policy defines the authentication requirements for accounts used at {{COMPANY_NAME}}, so that identities are verified securely and credentials are protected.

## 2. Scope

This policy applies to all personnel and third parties with accounts on {{COMPANY_NAME}} systems, and to service accounts and API credentials.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Owns this policy and configures authentication settings in the identity provider. |
| All personnel | Follow password and MFA requirements and protect their credentials. |

## 4. Policy statements

### 4.1 Passwords

- Passwords shall be at least {{MIN_PASSWORD_LENGTH}} characters long. Longer passphrases are encouraged.
- Passwords shall be unique for each work account and shall not be reused from personal accounts.
- Personnel shall store work passwords in {{PASSWORD_MANAGER}}.
- Passwords shall not be shared, sent by email or chat, or written down in unprotected places.
- Where systems support it, passwords known to be compromised shall be blocked.
- Passwords shall be changed immediately if compromise is suspected.

### 4.2 Multi-factor authentication and SSO

- MFA shall be required for the identity provider, email, cloud consoles, code repositories, production systems and any system holding customer data.
- Phishing-resistant MFA, such as passkeys or security keys, is preferred for administrators.
- SSO shall be used for business applications wherever supported.

### 4.3 Storage and transmission

- Systems shall store passwords only as salted hashes using a strong password hashing algorithm.
- Credentials shall be transmitted only over encrypted connections.
- Default passwords shall be changed before a system is put into use.

### 4.4 Service credentials

- API keys and service account credentials shall be stored in {{SECRETS_MANAGER}}, given minimum permissions and rotated if exposed.

## 5. Procedures checklist

- [ ] Set password length and MFA requirements in the identity provider.
- [ ] Roll out {{PASSWORD_MANAGER}} to all personnel.
- [ ] Enable SSO for supported applications.
- [ ] Check for default credentials on new systems.
- [ ] Move service credentials to {{SECRETS_MANAGER}}.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.1 | Logical access security over protected information assets |
| SOC 2 | CC6.2 | Registration and authorisation of users |
| ISO 27001:2022 | A.5.17 | Authentication information |
| ISO 27001:2022 | A.8.5 | Secure authentication |
| ISO 27001:2022 | A.5.16 | Identity management |
| GDPR | Art. 32 | Security of processing |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/password-authentication-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
