import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'analytics.json')

// Ensure data directory exists
function ensureDataDir() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ visits: [] }))
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    ensureDataDir()

    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
    
    data.visits.push({
      ...body,
      id: Date.now().toString(),
      ip: request.headers.get('x-forwarded-for') || 'unknown',
    })

    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Analytics tracking error:', error)
    return NextResponse.json({ error: 'Failed to track' }, { status: 500 })
  }
}

export async function GET() {
  try {
    ensureDataDir()
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
    return NextResponse.json(data)
  } catch (error) {
    console.error('Analytics read error:', error)
    return NextResponse.json({ visits: [] })
  }
}
