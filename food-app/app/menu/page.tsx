'use client'
import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'

type MenuItem = { id: number; name: string; category: string; price: number; image: string; rating: number; description: string }
type CartItem = { id: number; menuItem: MenuItem; quantity: number }

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [adding, setAdding] = useState<number | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    fetch('/api/menu').then(r => r.json()).then(setItems)
    fetch('/api/cart').then(r => r.json()).then(data => { if (Array.isArray(data)) setCart(data) })
  }, [])

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))]

  let filtered = items.filter(i =>
    (category === 'All' || i.category === category) &&
    i.name.toLowerCase().includes(search.toLowerCase())
  )

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)

  async function addToCart(menuItemId: number) {
    setAdding(menuItemId)
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ menuItemId }),
    })
    if (res.ok) {
      const data = await fetch('/api/cart').then(r => r.json())
      if (Array.isArray(data)) setCart(data)
      setToast('✅ Added to cart!')
    } else {
      setToast('❌ Failed to add. Please try again.')
    }
    setTimeout(() => setToast(''), 2500)
    setAdding(null)
  }

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0)

  return (
    <div style={styles.page}>
      <Navbar cartCount={cartCount} />
      {toast && <div style={styles.toast}>{toast}</div>}
      <div style={styles.container}>
        <h1 style={styles.heading}>Our Menu</h1>
        <div style={styles.controls}>
          <input style={styles.search} placeholder="🔍  Search dishes..." value={search}
            onChange={e => setSearch(e.target.value)} />
          <select style={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select style={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <div style={styles.grid}>
          {filtered.map(item => (
            <div key={item.id} style={styles.card}>
              <div style={styles.emoji}>{item.image}</div>
              <div style={styles.info}>
                <span style={styles.category}>{item.category}</span>
                <h3 style={styles.name}>{item.name}</h3>
                <div style={styles.row}>
                  <span style={styles.rating}>⭐ {item.rating}</span>
                  <span style={styles.price}>₹{item.price}</span>
                </div>
                <p style={styles.desc}>{item.description}</p>
                <button style={{ ...styles.addBtn, opacity: adding === item.id ? 0.6 : 1 }}
                  onClick={() => addToCart(item.id)} disabled={adding === item.id}>
                  {adding === item.id ? 'Adding...' : '+ Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p style={styles.empty}>No items found.</p>}
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#0f0f0f' },
  container: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px' },
  heading: { color: '#fff', fontSize: 28, fontWeight: 700, marginBottom: 24 },
  controls: { display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' },
  search: { flex: 1, minWidth: 200, background: '#1a1a1a', border: '1px solid #333', borderRadius: 8, padding: '11px 16px', color: '#fff', fontSize: 14, outline: 'none' },
  select: { background: '#1a1a1a', border: '1px solid #333', borderRadius: 8, padding: '11px 14px', color: '#fff', fontSize: 14, cursor: 'pointer', outline: 'none' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 },
  card: { background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s' },
  emoji: { fontSize: 64, textAlign: 'center', padding: '24px 0', background: '#111' },
  info: { padding: '16px' },
  category: { fontSize: 11, color: '#ff6b35', textTransform: 'uppercase', fontWeight: 600, letterSpacing: 1 },
  name: { color: '#fff', fontSize: 16, fontWeight: 600, margin: '6px 0 10px' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  rating: { color: '#aaa', fontSize: 13 },
  price: { color: '#ff6b35', fontSize: 18, fontWeight: 700 },
  addBtn: { width: '100%', background: '#ff6b35', border: 'none', borderRadius: 8, padding: '10px', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  empty: { color: '#555', textAlign: 'center', marginTop: 60, fontSize: 16 },
  desc: { color: '#888', fontSize: 12, marginBottom: 12, lineHeight: '1.5' },
  toast: { position: 'fixed', bottom: 24, right: 24, background: '#ff6b35', color: '#fff', padding: '12px 20px', borderRadius: 8, fontSize: 14, fontWeight: 600, zIndex: 999 },
}
