import { randomBytes } from 'node:crypto'
import { initializeLocalDatabase, createOwner, seedDrafts, validAdminEmail, normalizeEmail } from '../lib/cms/database.ts'
import { products } from '../lib/content.ts'
const email=normalizeEmail(process.argv[2]??'')
if(!validAdminEmail(email)){console.error('Usage: node --experimental-strip-types scripts/setup-local-cms.mjs <your-admin-email>');process.exit(1)}
const db=initializeLocalDatabase()
try {
  seedDrafts(db,products)
  const password=randomBytes(24).toString('base64url')
  createOwner(db,email,password)
  console.log('Local CMS initialized. Store this generated password securely; it is shown once.')
  console.log('Admin email:',email)
  console.log('Admin password:',password)
} finally {db.close()}
