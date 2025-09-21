'use client'

import { useEffect, useState } from 'react'

type Lead = {
  id: string
  createdAt: string
  source: 'CALL'|'EMAIL'|'WEBFORM'|'REFERRAL'
  fromEmail?: string | null
  fromPhone?: string | null
  summary: string
  status: 'NEW'|'QUALIFIED'|'WON'|'LOST'
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [summary, setSummary] = useState('')
  const [fromEmail, setFromEmail] = useState('')
  const [fromPhone, setFromPhone] = useState('')

  async function refresh() {
    const res = await fetch('/api/leads', { cache: 'no-store' })
    setLeads(await res.json())
  }

  useEffect(() => { refresh() }, [])

  async function createLead(e: React.FormEvent) {
    e.preventDefault()
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary, fromEmail, fromPhone, source: 'WEBFORM' })
    })
    setSummary(''); setFromEmail(''); setFromPhone('')
    refresh()
  }

  return (
    <div className="grid gap-4">
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">New Lead</h2>
        <form className="grid gap-3 md:grid-cols-2" onSubmit={createLead}>
          <label className="grid gap-1">
            <span className="label">Summary</span>
            <input className="input" value={summary} onChange={e=>setSummary(e.target.value)} placeholder="Leaky faucet at 123 Main" required />
          </label>
          <label className="grid gap-1">
            <span className="label">From Email</span>
            <input className="input" type="email" value={fromEmail} onChange={e=>setFromEmail(e.target.value)} placeholder="customer@email.com" />
          </label>
          <label className="grid gap-1">
            <span className="label">From Phone</span>
            <input className="input" value={fromPhone} onChange={e=>setFromPhone(e.target.value)} placeholder="+1 555 123 4567" />
          </label>
          <div className="flex items-end">
            <button className="btn btn-primary" type="submit">Create</button>
          </div>
        </form>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Leads</h2>
        <table className="table">
          <thead>
            <tr>
              <th>When</th><th>Summary</th><th>From</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(l => (
              <tr key={l.id}>
                <td>{new Date(l.createdAt).toLocaleString()}</td>
                <td>{l.summary}</td>
                <td>{l.fromEmail || l.fromPhone || '—'}</td>
                <td>{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
