import { NextRequest, NextResponse } from 'next/server';

// Mock orders data
const orders = [
  {
    id: '#ORD-2026-00142',
    userId: 'user1',
    items: [
      { productId: 1, name: 'Organic Tomatoes', quantity: 2, price: 4.99 },
      { productId: 2, name: 'Fresh Lettuce', quantity: 1, price: 3.49 },
    ],
    total: 26.95,
    status: 'delivered',
    createdAt: '2026-02-19',
    farmerId: 1,
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');

    let filtered = orders;

    if (userId) {
      filtered = filtered.filter(o => o.userId === userId);
    }

    if (status) {
      filtered = filtered.filter(o => o.status === status);
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      count: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Integrate with Supabase to create order
    const newOrder = {
      id: `#ORD-2026-${String(orders.length + 1).padStart(5, '0')}`,
      ...body,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: newOrder,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
