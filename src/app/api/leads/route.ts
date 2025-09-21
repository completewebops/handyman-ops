import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(leads)
}

export async function POST(req: Request) {
  const body = await req.json()
  const lead = await prisma.lead.create({
    data: {
      source: body.source ?? 'WEBFORM',
      fromEmail: body.fromEmail || null,
      fromPhone: body.fromPhone || null,
      summary: body.summary,
      status: 'NEW'
    }
  })
  return NextResponse.json(lead, { status: 201 })
}
