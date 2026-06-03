import { NextResponse } from 'next/server'
import { menuItems } from '@/lib/store'

export async function GET() {
  return NextResponse.json(menuItems)
}
