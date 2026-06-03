import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { users, nextUserId } from '@/lib/store'
import { signToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json()
  if (!name || !email || !password) return NextResponse.json({ error: 'All fields required' }, { status: 400 })
  if (users.find(u => u.email === email)) return NextResponse.json({ error: 'Email already in use' }, { status: 409 })
  const hashed = await bcrypt.hash(password, 10)
  const id = nextUserId
  ;(globalThis as any)._nextUserId = id + 1
  users.push({ id, name, email, password: hashed })
  const token = signToken({ id, email })
  const res = NextResponse.json({ success: true })
  res.cookies.set('token', token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 7 })
  return res
}
