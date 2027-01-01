# Asset Management Policy Template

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

This policy defines how {{COMPANY_NAME}} identifies, records, owns, protects and disposes of its information assets, so that every asset holding company or customer data is known and protected.

## 2. Scope

This policy covers all assets of {{COMPANY_NAME}}, including laptops and mobile devices, cloud accounts and resources, servers and databases, software and SaaS applications, source code repositories, domains, certificates and information stores.

## 3. Roles and responsibilities

| Role | Responsibilities |
|---|---|
| {{SECURITY_OWNER}} | Maintains the asset inventory and this policy. |
| Asset owners | Are accountable for the protection of the assets assigned to them and for classifying the information they hold. |
| All personnel | Look after assets issued to them and return them when they leave. |

## 4. Policy statements

### 4.1 Inventory

- {{COMPANY_NAME}} shall maintain an inventory of its information assets in {{ASSET_INVENTORY_LOCATION}}.
- Each asset shall have a named owner, a description, its location or provider, and the highest classification of information it holds.
- The inventory shall be reviewed at least {{INVENTORY_REVIEW_FREQUENCY}} and updated when assets are added, changed or retired.

### 4.2 Ownership and acceptable use

- Every asset shall have an owner responsible for ensuring it is protected in line with its classification.
- Assets shall be used in line with the Acceptable Use Policy.

### 4.3 Devices

- Laptops and mobile devices shall be recorded when issued, encrypted, kept up to date and protected with a screen lock.
- Personnel shall not store company data on removable media unless approved by {{SECURITY_OWNER}} and the media is encrypted.

### 4.4 Cloud and software

- Cloud resources, SaaS applications and domains shall be recorded, including the account owner and whether they process customer data.
- New SaaS tools that will process company or customer data shall be approved through the vendor review process before use.

### 4.5 Return and disposal

- Personnel shall return all company assets when their employment or contract ends, or when the asset is no longer needed.
- Devices and storage media shall be securely wiped or destroyed before disposal, reuse or return to a vendor, and the disposal shall be recorded.

## 5. Procedures checklist

- [ ] Create the asset inventory and assign owners.
- [ ] Record all laptops, phones, cloud accounts, SaaS tools, repositories and domains.
- [ ] Confirm encryption on every device.
- [ ] Add asset return to the offboarding checklist.
- [ ] Define the secure wipe or destruction method for retired devices.
- [ ] Review the inventory on schedule.

## 6. Framework mapping

This mapping shows where the policy can provide supporting evidence. It is indicative, not a certification or a guarantee of compliance.

| Framework | Reference | Topic |
|---|---|---|
| SOC 2 | CC6.1 | Logical access security over protected information assets |
| SOC 2 | CC6.5 | Protections over physical assets discontinued and data removed before disposal |
| ISO 27001:2022 | A.5.9 | Inventory of information and other associated assets |
| ISO 27001:2022 | A.5.10 | Acceptable use of information and other associated assets |
| ISO 27001:2022 | A.5.11 | Return of assets |
| ISO 27001:2022 | A.7.10 | Storage media |
| ISO 27001:2022 | A.7.14 | Secure disposal or re-use of equipment |
| ISO 27001:2022 | A.8.1 | User endpoint devices |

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

Source: [Security Policy Template Library](https://kushalpuriri7.github.io/security-policy-templates/asset-management-policy/) by Kushal Puri, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Got a security questionnaire? CiteTrust answers it from these policies, with citations → https://citetrust-app.cloud.run
