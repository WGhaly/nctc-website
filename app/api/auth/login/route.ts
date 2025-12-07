import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminUser } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()
    
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      )
    }
    
    const isValid = verifyAdminUser(username, password)
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
    
    // Create a simple session token (in production, use JWT or proper session management)
    const token = Buffer.from(`${username}:${Date.now()}`).toString('base64')
    
    const response = NextResponse.json({ success: true, token })
    
    // Set HTTP-only cookie
    response.cookies.set('nctc_admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 8 // 8 hours
    })
    
    return response
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
