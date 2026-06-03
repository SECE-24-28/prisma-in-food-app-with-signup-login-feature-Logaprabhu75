import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { users } from '@/lib/store'
import { signToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const { email, password } = await req.json()
  const user = users.find(u => u.email === email)
  if (!user || !(await bcrypt.compare(password, user.password)))
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  const token = signToken({ id: user.id, email: user.email })
  const res = NextResponse.json({ success: true })
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 })
  return res
}
