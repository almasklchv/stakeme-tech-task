import { NextResponse } from 'next/server'
import { BASE_URL } from '@/lib/variables'

export async function GET() {
  try {
    const response = await fetch(`${BASE_URL}/network-data`, {
      next: { 
        revalidate: 30,
        tags: ['network-data']
      }
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch network data: ${response.status}`)
    }
    
    const data = await response.json()
    
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60'
      }
    })
  } catch (error) {
    console.error('Error fetching network data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch network data' },
      { status: 500 }
    )
  }
}
