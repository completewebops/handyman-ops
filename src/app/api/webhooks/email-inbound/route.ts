import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// Minimal inbound email parser shape: { from, subject, text }
export async function POST(req: Request) {
  const body = await req.json().catch(()=>null)
  if (!body) return NextResponse.json({ error: { code: 'BAD_JSON', message: 'Invalid JSON' } }, { status: 400 })

  const fromEmail = typeof body.from === 'string' ? body.from : null
  const summary = body.subject || (body.text?.slice(0,140) ?? 'New email lead')
  const lead = await prisma.lead.create({
    data: { source: 'EMAIL', fromEmail, summary, status: 'NEW' }
  })

  return NextResponse.json({ ok: true, leadId: lead.id })
}
