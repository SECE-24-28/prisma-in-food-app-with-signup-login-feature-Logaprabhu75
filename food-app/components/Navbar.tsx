'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Navbar({ cartCount = 0 }: { cartCount?: number }) {
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <nav style={styles.nav}>
      <Link href="/menu" style={styles.brand}>🍽️ FoodApp</Link>
      <div style={styles.links}>
        <Link href="/menu" style={styles.link}>Menu</Link>
        <Link href="/cart" style={styles.cartBtn}>
          🛒 Cart {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
        </Link>
        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </div>
    </nav>
  )
}

const styles: Record<string, React.CSSProperties> = {
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 32px', background: '#1a1a1a', borderBottom: '1px solid #2a2a2a', position: 'sticky', top: 0, zIndex: 100 },
  brand: { color: '#ff6b35', fontSize: 20, fontWeight: 700, textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: 20 },
  link: { color: '#ccc', textDecoration: 'none', fontSize: 14 },
  cartBtn: { color: '#fff', textDecoration: 'none', background: '#ff6b35', padding: '8px 16px', borderRadius: 8, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 },
  badge: { background: '#fff', color: '#ff6b35', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 },
  logoutBtn: { background: 'none', border: '1px solid #444', borderRadius: 8, color: '#ccc', padding: '8px 14px', fontSize: 13, cursor: 'pointer' },
}
