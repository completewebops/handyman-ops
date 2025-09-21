import '../styles/globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Handyman Ops',
  description: 'Leads, jobs, invoices, tools.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <div className="container-max py-6">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-bold">Handyman Ops</h1>
            <nav className="flex gap-2">
              <a className="btn" href="/leads">Leads</a>
              <a className="btn" href="/customers">Customers</a>
              <a className="btn" href="/">Dashboard</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
