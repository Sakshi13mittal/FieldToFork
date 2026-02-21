import { NextRequest, NextResponse } from 'next/server';

// Mock reviews data
const reviews = [
  {
    id: 1,
    orderId: '#ORD-2026-00142',
    farmerId: 1,
    rating: 5,
    text: 'Excellent quality produce! Arrived fresh and exactly as described.',
    author: 'John Doe',
    createdAt: '2026-02-20',
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const farmerId = searchParams.get('farmerId');
    const productId = searchParams.get('productId');

    let filtered = reviews;

    if (farmerId) {
      filtered = filtered.filter(r => r.farmerId === parseInt(farmerId));
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      averageRating: filtered.length > 0
        ? (filtered.reduce((sum, r) => sum + r.rating, 0) / filtered.length).toFixed(1)
        : 0,
      count: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Integrate with Supabase to create review
    const newReview = {
      id: reviews.length + 1,
      ...body,
      createdAt: new Date().toISOString().split('T')[0],
    };

    return NextResponse.json({
      success: true,
      data: newReview,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
