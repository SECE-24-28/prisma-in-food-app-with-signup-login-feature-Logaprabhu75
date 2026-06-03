'use client'
import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'

type CartItem = { id: number; quantity: number; menuItem: { name: string; price: number; image: string; category: string } }

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])

  async function loadCart() {
    const data = await fetch('/api/cart').then(r => r.json())
    if (Array.isArray(data)) setCart(data)
  }

  useEffect(() => { loadCart() }, [])

  async function remove(cartId: number) {
    await fetch('/api/cart', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cartId }) })
    loadCart()
  }

  const subtotal = cart.reduce((sum, c) => sum + c.menuItem.price * c.quantity, 0)
  const gst = Math.round(subtotal * 0.05)
  const total = subtotal + gst

  return (
    <div style={styles.page}>
      <Navbar cartCount={cart.reduce((s, c) => s + c.quantity, 0)} />
      <div style={styles.container}>
        <h1 style={styles.heading}>Your Cart</h1>
        {cart.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize: 48 }}>🛒</p>
            <p style={{ color: '#555' }}>Your cart is empty</p>
          </div>
        ) : (
          <div style={styles.layout}>
            <div style={styles.items}>
              {cart.map(c => (
                <div key={c.id} style={styles.card}>
                  <span style={styles.emoji}>{c.menuItem.image}</span>
                  <div style={styles.info}>
                    <p style={styles.name}>{c.menuItem.name}</p>
                    <p style={styles.meta}>{c.menuItem.category} · ₹{c.menuItem.price} × {c.quantity}</p>
                  </div>
                  <div style={styles.right}>
                    <span style={styles.price}>₹{c.menuItem.price * c.quantity}</span>
                    <button style={styles.removeBtn} onClick={() => remove(c.id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.summary}>
              <h2 style={styles.summaryTitle}>Order Summary</h2>
              {cart.map(c => (
                <div key={c.id} style={styles.summaryRow}>
                  <span style={{ color: '#aaa' }}>{c.menuItem.name} ×{c.quantity}</span>
                  <span style={{ color: '#fff' }}>₹{(c.menuItem.price * c.quantity)}</span>
                </div>
              ))}
              <div style={styles.divider} />
              <div style={styles.summaryRow}>
                <span style={{ color: '#aaa' }}>Subtotal</span>
                <span style={{ color: '#fff' }}>₹{subtotal}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={{ color: '#aaa' }}>GST (5%)</span>
                <span style={{ color: '#fff' }}>₹{gst}</span>
              </div>
              <div style={styles.divider} />
              <div style={{ ...styles.summaryRow, fontWeight: 700 }}>
                <span style={{ color: '#fff' }}>Total</span>
                <span style={{ color: '#ff6b35', fontSize: 20 }}>₹{total}</span>
              </div>
              <button style={styles.checkoutBtn}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#0f0f0f' },
  container: { maxWidth: 1000, margin: '0 auto', padding: '32px 24px' },
  heading: { color: '#fff', fontSize: 28, fontWeight: 700, marginBottom: 24 },
  empty: { textAlign: 'center', marginTop: 80 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' },
  items: { display: 'flex', flexDirection: 'column', gap: 12 },
  card: { background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 },
  emoji: { fontSize: 36 },
  info: { flex: 1 },
  name: { color: '#fff', fontWeight: 600, margin: 0 },
  meta: { color: '#666', fontSize: 13, margin: '4px 0 0' },
  right: { display: 'flex', alignItems: 'center', gap: 16 },
  price: { color: '#ff6b35', fontWeight: 700, fontSize: 16 },
  removeBtn: { background: 'none', border: '1px solid #444', borderRadius: 6, color: '#888', width: 30, height: 30, cursor: 'pointer', fontSize: 12 },
  summary: { background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14, padding: '24px' },
  summaryTitle: { color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 16 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 },
  divider: { borderTop: '1px solid #2a2a2a', margin: '16px 0' },
  checkoutBtn: { width: '100%', background: '#ff6b35', border: 'none', borderRadius: 8, padding: '13px', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 16 },
}
