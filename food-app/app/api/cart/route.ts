import { NextRequest, NextResponse } from 'next/server'
import { cart, menuItems } from '@/lib/store'
import { getUser } from '@/lib/auth'
import { cookies } from 'next/headers'

async function getUserId(): Promise<string> {
  const user = await getUser()
  if (user) return `u_${user.id}`
  const cookieStore = await cookies()
  const gid = cookieStore.get('gid')?.value
  return gid ?? `g_${Math.random().toString(36).slice(2)}`
}

function setGuestCookie(res: NextResponse, userId: string) {
  if (userId.startsWith('g_')) {
    res.cookies.set('gid', userId, { path: '/', maxAge: 60 * 60 * 24 * 7 })
  }
}

export async function GET() {
  const userId = await getUserId()
  const items = cart
    .filter(c => c.userId === (userId as any))
    .map(c => ({ ...c, menuItem: menuItems.find(m => m.id === c.menuItemId) }))
  const res = NextResponse.json(items)
  setGuestCookie(res, userId)
  return res
}

export async function POST(req: NextRequest) {
  const userId = await getUserId()
  const { menuItemId } = await req.json()
  const existing = cart.find(c => c.userId === (userId as any) && c.menuItemId === menuItemId)
  if (existing) {
    existing.quantity += 1
  } else {
    const g = globalThis as any
    g._nextCartId = (g._nextCartId ?? 0) + 1
    cart.push({ id: g._nextCartId, userId: userId as any, menuItemId, quantity: 1 })
  }
  const res = NextResponse.json({ success: true })
  setGuestCookie(res, userId)
  return res
}

export async function DELETE(req: NextRequest) {
  const userId = await getUserId()
  const { cartId } = await req.json()
  const idx = cart.findIndex(c => c.id === cartId && c.userId === (userId as any))
  if (idx !== -1) cart.splice(idx, 1)
  const res = NextResponse.json({ success: true })
  setGuestCookie(res, userId)
  return res
}
