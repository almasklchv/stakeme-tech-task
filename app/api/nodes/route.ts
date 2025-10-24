import { NextResponse } from 'next/server'
import { BASE_URL } from '@/lib/variables'

export async function GET() {
  try {
    const response = await fetch(`${BASE_URL}/map-data`, {
      next: { 
        revalidate: 30,
        tags: ['nodes-data']
      }
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch nodes data: ${response.status}`)
    }
    
    const data = await response.json()
    
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60'
      }
    })
  } catch (error) {
    console.error('Error fetching nodes data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch nodes data' },
      { status: 500 }
    )
  }
}
