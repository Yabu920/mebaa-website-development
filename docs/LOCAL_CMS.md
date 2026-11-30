# Phase 5A — local-only CMS

Requirements: Node 22.16+ (built-in node:sqlite, experimental in Node 22), local disk, development server bound to loopback. No extra package or hosted account. This is not a production architecture decision.

1. From repository root run:
   node --experimental-strip-types scripts/setup-local-cms.mjs YOUR_ADMIN_EMAIL
   The script seeds product drafts and creates one owner with a randomly generated password printed once. Store it securely; never paste it into GitHub/chat. Re-running will refuse to replace an existing owner. Do not delete the database to reset access without backup.
2. Set MEBAA_LOCAL_CMS=1 in .env.local (ignored). Keep other environment settings.
3. Run npm run dev -- --hostname 127.0.0.1 --port 3000
4. Open http://127.0.0.1:3000/admin/login and sign in. Edit a product draft, reload, and confirm it persisted. Sign out and verify /admin redirects to login. Use synthetic content only.

The database is .mebaa-data/cms.sqlite (ignored with WAL/SHM files). Store outside public directory. Use a controlled local machine, never expose this dev server on a network. The exact localhost/127.0.0.1 port 3000 host and HTTP Origin are required for writes; cookie is intentionally not Secure for loopback HTTP, but HttpOnly, SameSite Strict, eight-hour TTL, opaque token hashed in DB. Passwords are salted scrypt hashes. Login throttling is a persistent local global five-attempt/15-minute limit. No default account, no remote authentication, no production activation (NODE_ENV development required). This is a small dev-only implementation, not a production auth solution.

Schema v1: users, sessions, login_attempts, product_drafts, audit_log. Product edits use parameterized SQL, revision checks and a transactional audit entry. Public catalog stays static; no publishing or real inquiries yet. No media uploads, email, role administration or production data. Backup a stopped database (including sidecar files if present) securely; do not commit. For production, select a managed DB/hosting and audited authentication, TLS/Secure cookies, distributed rate limiting, recovery/MFA, secure storage and server-side RBAC, privacy/retention, migrations and tests.

## Phase 5B local publishing
Existing v1 databases upgrade transactionally to v2 on local CMS access, preserving users, sessions, drafts and audit history. Initial published snapshots come from the original source catalog, never from saved edited drafts. Back up .mebaa-data while the server is stopped before upgrading. Do not rerun owner setup. Save draft and publish are separate; only owner can publish/unpublish/archive/restore. Archive is reversible soft deletion. Category assignment uses the four existing product categories; arbitrary category definitions and image upload are not yet implemented. Production builds continue to use static source data; local public catalog changes require the existing loopback development configuration. New products initially have no photo. Refresh the public page after changes. No live inquiries.
