import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'contacts.json')

// Ensure data directory exists
function ensureDataDir() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]))
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    ensureDataDir()

    const contacts = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
    
    contacts.push({
      ...body,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'new'
    })

    fs.writeFileSync(DATA_FILE, JSON.stringify(contacts, null, 2))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json({ error: 'Failed to submit' }, { status: 500 })
  }
}

export async function GET() {
  try {
    ensureDataDir()
    const contacts = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
    return NextResponse.json(contacts)
  } catch (error) {
    console.error('Contact read error:', error)
    return NextResponse.json([])
  }
}
