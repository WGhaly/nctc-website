import { NextRequest, NextResponse } from 'next/server'
import { getInnovations, createInnovation, updateInnovation, deleteInnovation } from '@/lib/db'

function verifyAuth(request: NextRequest): boolean {
  const token = request.cookies.get('nctc_admin_token')
  return !!token
}

export async function GET(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const innovations = getInnovations()
  return NextResponse.json(innovations)
}

export async function POST(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const data = await request.json()
    const innovation = createInnovation(data)
    return NextResponse.json(innovation, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
  }
}

export async function PUT(request: NextRequest) {
  if (!verifyAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const { id, ...updates } = await request.json()
    const innovation = updateInnovation(id, updates)
    
    if (!innovation) {
      return NextResponse.json({ error: 'Innovation not found' }, { status: 404 })
    }
    
    return NextResponse.json(innovation)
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
  
  const success = deleteInnovation(id)
  
  if (!success) {
    return NextResponse.json({ error: 'Innovation not found' }, { status: 404 })
  }
  
  return NextResponse.json({ success: true })
}
