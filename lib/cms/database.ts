import { DatabaseSync } from 'node:sqlite'
import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { migrateCatalog } from './catalog-db.ts'
import { migrateMedia } from './media-db.ts'
import { migratePages } from './pages-db.ts'
import { products } from '../content.ts'

export const SESSION_SECONDS = 8 * 60 * 60
const LOGIN_WINDOW = 15 * 60
const LOGIN_LIMIT = 5
const scryptOptions = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }
const tokenHash = (token: string) => createHash('sha256').update(token).digest('hex')
export const databasePath = () => join(process.cwd(), '.mebaa-data', 'cms.sqlite')
export const localCmsEnabled = () => process.env.NODE_ENV === 'development' && process.env.MEBAA_LOCAL_CMS === '1'
export const normalizeEmail = (email: string) => email.trim().toLowerCase()
export const validAdminEmail = (email: string) => email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export function migrate(db: DatabaseSync) {
  const version = Number(db.prepare('PRAGMA user_version').get()?.user_version)
  if (version === 1 || version === 2 || version === 3 || version === 4) return
  if (version !== 0) throw new Error('Unsupported CMS schema version')
  db.exec(`BEGIN IMMEDIATE;
    CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('owner','editor')), active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)));
    CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
    CREATE INDEX sessions_expiry ON sessions(expires_at);
    CREATE TABLE login_attempts (id INTEGER PRIMARY KEY CHECK(id=1), attempts INTEGER NOT NULL, window_start INTEGER NOT NULL);
    CREATE TABLE product_drafts (slug TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, descriptor TEXT NOT NULL, note TEXT NOT NULL, source_status TEXT NOT NULL CHECK(source_status IN ('published','draft')), revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>0), updated_at INTEGER NOT NULL);
    CREATE TABLE audit_log (id INTEGER PRIMARY KEY, actor_id INTEGER NOT NULL REFERENCES users(id), action TEXT NOT NULL, entity TEXT NOT NULL, created_at INTEGER NOT NULL);
    PRAGMA user_version=1;
    COMMIT;`)
}

export function openDatabase(path: string, initialize = false) {
  if (!initialize && !existsSync(path)) throw new Error('CMS database not initialized')
  const db = new DatabaseSync(path)
  try {
    db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;')
    if (initialize) migrate(db)
    else if (![1,2,3,4].includes(Number(db.prepare('PRAGMA user_version').get()?.user_version))) throw new Error('CMS schema mismatch')
    return db
  } catch (error) { db.close(); throw error }
}
export function openLocalCms() {
  if (!localCmsEnabled()) throw new Error('Local CMS is disabled')
  const db = openDatabase(databasePath())
  try { migrateCatalog(db, products); migrateMedia(db); migratePages(db); return db } catch (error) { db.close(); throw error }
}
export function initializeLocalDatabase() {
  mkdirSync(join(process.cwd(), '.mebaa-data'), { recursive: true, mode: 0o700 })
  return openDatabase(databasePath(), true)
}

export function hashPassword(password: string): string {
  if (password.length < 16 || password.length > 128) throw new Error('Password length outside policy')
  const salt = randomBytes(16)
  const hash = scryptSync(password, salt, 64, scryptOptions)
  return salt.toString('hex') + ':' + hash.toString('hex')
}
export function verifyPassword(password: string, stored: string) {
  if (password.length > 128 || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored)) return false
  const [salt, hash] = stored.split(':')
  const actual = scryptSync(password, Buffer.from(salt,'hex'),64,scryptOptions)
  return timingSafeEqual(actual, Buffer.from(hash,'hex'))
}
export type AdminUser = { id:number; email:string; role:'owner'|'editor' }
export function createOwner(db: DatabaseSync, email: string, password: string) {
  email = normalizeEmail(email)
  if (!validAdminEmail(email)) throw new Error('Invalid admin email')
  const hash = hashPassword(password)
  db.exec('BEGIN IMMEDIATE')
  try {
    if (Number(db.prepare('SELECT count(*) AS count FROM users').get()?.count) !== 0) throw new Error('Admin already initialized; no account changed')
    db.prepare("INSERT INTO users(email,password_hash,role) VALUES(?,?,'owner')").run(email,hash)
    db.exec('COMMIT')
  } catch(error){db.exec('ROLLBACK');throw error}
}
export function authenticate(db: DatabaseSync, email: string, password: string, now = Math.floor(Date.now()/1000)): string | null {
  db.exec('BEGIN IMMEDIATE')
  try {
    const attempt = db.prepare('SELECT attempts,window_start FROM login_attempts WHERE id=1').get()
    const start = Number(attempt?.window_start ?? now)
    const fresh = !attempt || now-start >= LOGIN_WINDOW
    const count = fresh ? 0 : Number(attempt.attempts)
    if (count >= LOGIN_LIMIT) { db.exec('COMMIT'); return null }
    db.prepare('INSERT INTO login_attempts VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET attempts=excluded.attempts,window_start=excluded.window_start').run(count+1,fresh?now:start)
    const user = db.prepare('SELECT id,password_hash FROM users WHERE email=? AND active=1').get(normalizeEmail(email))
    const valid = verifyPassword(password, typeof user?.password_hash === 'string' ? user.password_hash : '0'.repeat(32)+':'+ '0'.repeat(128))
    if (!user || !valid) { db.exec('COMMIT'); return null }
    const token = randomBytes(32).toString('hex')
    db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now)
    db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(tokenHash(token),Number(user.id),now+SESSION_SECONDS)
    db.prepare('DELETE FROM login_attempts').run()
    db.exec('COMMIT')
    return token
  } catch(error){db.exec('ROLLBACK');throw error}
}
export function getSession(db: DatabaseSync, token: string|undefined, now = Math.floor(Date.now()/1000)): AdminUser|null {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null
  const user = db.prepare('SELECT u.id,u.email,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.active=1').get(tokenHash(token),now)
  if (!user || (user.role!=='owner' && user.role!=='editor')) return null
  return {id:Number(user.id),email:String(user.email),role:user.role}
}
export function revokeSession(db: DatabaseSync, token: string|undefined) {
  if (token && /^[a-f0-9]{64}$/.test(token)) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(tokenHash(token))
}
export type ProductDraft = {slug:string;name:string;category:string;descriptor:string;note:string;source_status:'published'|'draft';revision:number;updated_at:number}
export function seedDrafts(db: DatabaseSync, products: readonly {slug:string;name:string;category:string;descriptor:string;note:string;status:'published'|'draft'}[]) {
  const insert = db.prepare('INSERT OR IGNORE INTO product_drafts(slug,name,category,descriptor,note,source_status,updated_at) VALUES(?,?,?,?,?,?,?)')
  db.exec('BEGIN IMMEDIATE')
  try {
    for (const p of products) insert.run(p.slug,p.name,p.category,p.descriptor,p.note,p.status,Date.now())
    db.exec('COMMIT')
  } catch(error){db.exec('ROLLBACK');throw error}
}
export function listDrafts(db: DatabaseSync): ProductDraft[] {
  return db.prepare('SELECT * FROM product_drafts ORDER BY name').all() as unknown as ProductDraft[]
}
export function updateDraft(db: DatabaseSync, actor: AdminUser, input: {slug:string;revision:number;name:string;descriptor:string;note:string}) {
  const name=input.name.trim(),descriptor=input.descriptor.trim(),note=input.note.trim()
  if (!['owner','editor'].includes(actor.role) || !/^[a-z0-9-]{1,80}$/.test(input.slug) || !Number.isSafeInteger(input.revision) || input.revision<1 || !name || name.length>120 || !descriptor || descriptor.length>240 || !note || note.length>3000) return false
  db.exec('BEGIN IMMEDIATE')
  try {
    const result=db.prepare('UPDATE product_drafts SET name=?,descriptor=?,note=?,revision=revision+1,updated_at=? WHERE slug=? AND revision=?').run(name,descriptor,note,Date.now(),input.slug,input.revision)
    if(Number(result.changes)!==1){db.exec('ROLLBACK');return false}
    db.prepare('INSERT INTO audit_log(actor_id,action,entity,created_at) VALUES(?,?,?,?)').run(actor.id,'product.draft.updated',input.slug,Date.now())
    db.exec('COMMIT');return true
  } catch(error){db.exec('ROLLBACK');throw error}
}
