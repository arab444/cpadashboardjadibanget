import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET all recent leads
export async function GET() {
  try {
    const recentLeads = await db.lead.findMany({
      take: 10,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        offer: {
          select: {
            name: true,
          },
        },
      },
    })

    const formattedLeads = recentLeads.map(lead => ({
      id: lead.id,
      subId: lead.subId || 'No Sub ID',
      country: lead.country,
      offerName: lead.offer?.name ?? 'Unknown Offer',
      revenue: lead.revenue,
      createdAt: lead.createdAt.toISOString(),
    }))

    return NextResponse.json(formattedLeads)
  } catch (error) {
    console.error('Error fetching recent leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch recent leads', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
