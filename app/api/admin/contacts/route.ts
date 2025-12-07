import { NextRequest, NextResponse } from 'next/server'
import { getContacts, updateContactStatus, deleteContact } from '@/lib/db'

function verifyAuth(request: NextRequest): boolean {
  const token = request.cookies.get('nctc_admin_token')
  return !!token
}

export async function GET(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const contacts = getContacts()
  return NextResponse.json(contacts)
}

export async function PUT(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const { id, status } = await request.json()
    const contact = updateContactStatus(id, status)
    
    if (!contact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 })
    }
    
    return NextResponse.json(contact)
  } catch (error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  
  if (!id) {
    return NextResponse.json({ error: 'ID is required' }, { status: 400 })
  }
  
  const success = deleteContact(id)
  
  if (!success) {
    return NextResponse.json({ error: 'Contact not found' }, { status: 404 })
  }
  
  return NextResponse.json({ success: true })
}
