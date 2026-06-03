import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FoodApp',
  description: 'Order your favourite food',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', background: '#0f0f0f' }}>
        {children}
      </body>
    </html>
  )
}
