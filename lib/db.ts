import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

export interface Innovation {
  id: string
  title: string
  description: string
  trl: number
  commercializationScore: number
  marketReadiness: number
  businessCaseScore: number
  institution: string
  cluster: string
  contactEmail: string
  createdAt: string
  status: 'active' | 'pending' | 'archived'
}

export interface Contact {
  id: string
  name: string
  email: string
  organization: string
  stakeholderType: string
  message: string
  createdAt: string
  status: 'new' | 'reviewed' | 'responded'
}

export interface AdminUser {
  username: string
  passwordHash: string
  role: 'admin' | 'viewer'
}

// File paths
const INNOVATIONS_FILE = path.join(DATA_DIR, 'innovations.json')
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json')
const ADMIN_USERS_FILE = path.join(DATA_DIR, 'admin-users.json')

// Initialize files if they don't exist
function initFile(filePath: string, defaultData: any) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2))
  }
}

// Innovations CRUD
export function getInnovations(): Innovation[] {
  initFile(INNOVATIONS_FILE, [])
  const data = fs.readFileSync(INNOVATIONS_FILE, 'utf-8')
  return JSON.parse(data)
}

export function getInnovation(id: string): Innovation | null {
  const innovations = getInnovations()
  return innovations.find(i => i.id === id) || null
}

export function createInnovation(innovation: Omit<Innovation, 'id' | 'createdAt'>): Innovation {
  const innovations = getInnovations()
  const newInnovation: Innovation = {
    ...innovation,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  innovations.push(newInnovation)
  fs.writeFileSync(INNOVATIONS_FILE, JSON.stringify(innovations, null, 2))
  return newInnovation
}

export function updateInnovation(id: string, updates: Partial<Innovation>): Innovation | null {
  const innovations = getInnovations()
  const index = innovations.findIndex(i => i.id === id)
  if (index === -1) return null
  
  innovations[index] = { ...innovations[index], ...updates }
  fs.writeFileSync(INNOVATIONS_FILE, JSON.stringify(innovations, null, 2))
  return innovations[index]
}

export function deleteInnovation(id: string): boolean {
  const innovations = getInnovations()
  const filtered = innovations.filter(i => i.id !== id)
  if (filtered.length === innovations.length) return false
  
  fs.writeFileSync(INNOVATIONS_FILE, JSON.stringify(filtered, null, 2))
  return true
}

// Contacts CRUD
export function getContacts(): Contact[] {
  initFile(CONTACTS_FILE, [])
  const data = fs.readFileSync(CONTACTS_FILE, 'utf-8')
  return JSON.parse(data)
}

export function updateContactStatus(id: string, status: Contact['status']): Contact | null {
  const contacts = getContacts()
  const index = contacts.findIndex(c => c.id === id)
  if (index === -1) return null
  
  contacts[index].status = status
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2))
  return contacts[index]
}

export function deleteContact(id: string): boolean {
  const contacts = getContacts()
  const filtered = contacts.filter(c => c.id !== id)
  if (filtered.length === contacts.length) return false
  
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(filtered, null, 2))
  return true
}

// Admin Users
export function getAdminUsers(): AdminUser[] {
  // Default admin user (password: NCTC@dm1n2024!)
  const defaultUsers: AdminUser[] = [
    {
      username: 'nctc_admin',
      passwordHash: '$2a$10$rKZxLjEXmJ8YvB5qQxK8dOZKH9mQYvBHKxLZYvBHKxLZYvBHKxLZY', // This is a placeholder
      role: 'admin'
    }
  ]
  
  initFile(ADMIN_USERS_FILE, defaultUsers)
  const data = fs.readFileSync(ADMIN_USERS_FILE, 'utf-8')
  return JSON.parse(data)
}

export function verifyAdminUser(username: string, password: string): boolean {
  // Simple authentication for now
  // In production, use proper password hashing with bcrypt
  return username === 'nctc_admin' && password === 'NCTC@dm1n2024!'
}
