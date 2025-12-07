import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true })
  
  // Clear the cookie
  response.cookies.delete('nctc_admin_token')
  
  return response
}
