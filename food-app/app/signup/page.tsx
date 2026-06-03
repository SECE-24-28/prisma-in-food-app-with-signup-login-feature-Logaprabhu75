'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) router.push('/menu')
    else {
      const data = await res.json()
      setError(data.error)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🍽️</div>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.sub}>Join us for amazing food</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input style={styles.input} placeholder="Full Name" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input style={styles.input} placeholder="Email" type="email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input style={styles.input} placeholder="Password" type="password" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button style={styles.btn} type="submit">Sign Up</button>
        </form>
        <p style={styles.link}>Already have an account? <Link href="/login" style={styles.a}>Login</Link></p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f0f0f' },
  card: { background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 16, padding: '48px 40px', width: 380, textAlign: 'center' },
  logo: { fontSize: 48, marginBottom: 12 },
  title: { color: '#fff', fontSize: 26, fontWeight: 700, margin: '0 0 4px' },
  sub: { color: '#666', fontSize: 14, marginBottom: 28 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  input: { background: '#111', border: '1px solid #333', borderRadius: 8, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none' },
  btn: { background: '#ff6b35', border: 'none', borderRadius: 8, padding: '13px', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4 },
  error: { color: '#ff4444', fontSize: 13, marginBottom: 8 },
  link: { color: '#666', fontSize: 13, marginTop: 20 },
  a: { color: '#ff6b35', textDecoration: 'none' },
}
