# Backend integration boundary (Phase 5 preparation)

The public frontend does not send messages or accept orders. lib/inquiry-contract.ts defines version 1 discriminated RFQ/contact payloads, validates untrusted shapes, required fields, limits and allowed catalog selections, strips unknown fields and formats a private text draft. It is not an API or a persistence layer.

Proposed server boundary: POST /api/inquiries. Do not enable until persistent storage, HTTPS, request size limit, origin checks, anti-abuse/rate limits, server-side validation, consent/privacy notice and operations workflow are configured. Revalidate published product IDs and allowed units/packaging against the live database at submission, not only the current static catalog. Return a success reference only after durable commit. Never log request payloads or return private buyer details in errors. Use idempotency keys for retries, transaction for inquiry and line items, and separate email-delivery state. Contact and partnership are inquiry kinds, not implicit user accounts.

## Proposed logical entities (database provider not selected)
- users, roles, permissions, user_roles, sessions; protected admin authentication with password hashing or managed identity, revocation, RBAC, and audit events.
- products, categories, product_images, product_specs, packaging_options, documents, publication status and revisions.
- inquiries, inquiry_items, buyer_contact, status_history, notification_outbox, retention policy; private, access-controlled, no public list.
- pages, page_sections (typed block data), navigation_items, journal_articles, media_assets (license/rights/approval/alt/focal point/checksum), site_settings, translations, motion settings and SEO metadata.
- publish workflow: draft, review, publish, rollback; public read views exclude drafts and unapproved media. Storage adapter validates media type/size and prevents executable uploads. Audit logs redact personal data and credentials.

Next milestone: select database and hosting target with owner, then implement migrations, authentication, secure API and admin CRUD in a protected development environment. No database provider or credentials have been invented; no live endpoint added. The logical entities are a design proposal, not an implemented schema.

Phase 5A uses local SQLite only as a development foundation, not a production provider selection. Schema includes users, hashed sessions, login throttling, product drafts and audit events. Publishing and inquiry persistence remain disabled. See LOCAL_CMS.md for setup and security constraints.
