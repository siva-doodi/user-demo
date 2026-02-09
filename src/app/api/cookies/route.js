import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// SET COOKIE
export async function POST() {
  const response = NextResponse.json({ message: 'Cookie set' })

  response.cookies.set('my_cookie', 'Hello from Home Page 🍪', {
    path: '/',
    sameSite: 'lax',
    secure: false, // HTTP / EC2
    httpOnly: false,
  })

  return response
}

// GET COOKIE ✅ FIXED
export async function GET() {
  const cookieStore = await cookies()   // 🔥 MUST be awaited
  const cookie = cookieStore.get('my_cookie')

  return NextResponse.json({
    cookie: cookie?.value || null,
  })
}
